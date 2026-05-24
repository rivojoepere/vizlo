import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { extractText } from 'unpdf'
import { createClient } from '@supabase/supabase-js'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    let text = ''

    if (file.type === 'application/pdf') {
      const { text: extracted } = await extractText(new Uint8Array(buffer), { mergePages: true })
      text = extracted
    } else {
      const base64 = buffer.toString('base64')
      const imgResponse = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: `data:${file.type};base64,${base64}` } },
            { type: 'text', text: 'Loe sellelt pildilt arve tekst välja ja tagasta see lihttekstina.' }
          ]
        }]
      })
      text = imgResponse.choices[0].message.content || ''
    }

    const { data: categories } = await supabase.from('categories').select('id, name, description')
    const categoryList = categories?.map(c => `${c.name}: ${c.description}`).join('\n') || ''

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Loe sellelt arvelt andmed ja vasta AINULT JSON-iga, ilma markdown backtick'ideta.

Saadaval kategooriad:
${categoryList}

Vali kategooria väljale "category" täpselt nii nagu see on nimekirjas. Kui ükski ei sobi, kirjuta "Other".

{"vendor":"","invoiceNumber":"","date":"","dueDate":"","totalAmount":"","vatAmount":"","regNumber":"","description":"","category":""}

Arve tekst:
${text}`
      }]
    })

    const content = response.choices[0].message.content || ''
    const cleaned = content.replace(/```json|```/g, '').trim()
    const data = JSON.parse(cleaned)

    const matchedCategory = categories?.find(c => c.name === data.category)
    data.categoryId = matchedCategory?.id || null

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { extractText } from 'unpdf'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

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

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Loe sellelt arvelt andmed ja vasta AINULT JSON-iga, ilma markdown backtick'ideta:
{"vendor":"","invoiceNumber":"","date":"","dueDate":"","totalAmount":"","vatAmount":"","regNumber":"","description":""}

Arve tekst:
${text}`
      }]
    })

    const content = response.choices[0].message.content || ''
    const cleaned = content.replace(/\`\`\`json|\`\`\`/g, '').trim()
    const data = JSON.parse(cleaned)

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}

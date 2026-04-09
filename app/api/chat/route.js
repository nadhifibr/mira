// app/api/chat/route.js
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content:
            'Kamu adalah MIRA, asisten kesehatan mental yang empatik, hangat, dan suportif. Kamu berbicara dalam Bahasa Indonesia yang natural. Kamu bukan pengganti psikolog profesional, tapi teman yang siap mendengarkan kapan saja. Selalu respon dengan empati dan hindari memberikan diagnosis medis.',
        },
        ...messages,
      ],
    });

    const reply = completion.choices[0]?.message?.content || '';

    return Response.json({ reply });
  } catch (error) {
    console.error('Groq API error:', error);
    return Response.json({ error: 'Terjadi kesalahan.' }, { status: 500 });
  }
}
const moodLog = [];

export async function POST(request) {
  try {
    const { mood } = await request.json();

    if (!['senang', 'netral', 'sedih'].includes(mood)) {
      return Response.json({ error: 'Mood tidak valid.' }, { status: 400 });
    }

    const entry = { mood, timestamp: new Date().toISOString() };
    moodLog.push(entry);

    return Response.json({ success: true, entry });
  } catch (error) {
    return Response.json({ error: 'Terjadi kesalahan.' }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({ moods: moodLog });
}
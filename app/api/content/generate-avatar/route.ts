import { NextRequest, NextResponse } from 'next/server';

// D-ID API integration for generating lip-sync avatar videos.
// Get your API key at https://studio.d-id.com → Settings → API
//
// Avatar images: Use royalty-free AI faces from https://thispersondoesnotexist.com
// or generate them with Midjourney/DALL-E and host them publicly.
//
// Usage: POST /api/content/generate-avatar
// Body: { id: "sarah", script: "...", avatarUrl: "https://...", voice: "en-US-JennyNeural" }
// Returns: { videoUrl, status, talkId }

const DID_API = 'https://api.d-id.com';

// Default voices per persona (Azure Cognitive Services voices supported by D-ID)
const VOICES: Record<string, { voiceId: string; provider: 'microsoft' }> = {
  female_warm: { voiceId: 'en-US-JennyNeural', provider: 'microsoft' },
  female_soft: { voiceId: 'en-US-AriaNeural', provider: 'microsoft' },
  male_calm:   { voiceId: 'en-US-GuyNeural', provider: 'microsoft' },
  male_deep:   { voiceId: 'en-US-DavisNeural', provider: 'microsoft' },
};

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const didKey = process.env.DID_API_KEY;
  if (!didKey) {
    return NextResponse.json({ error: 'DID_API_KEY not configured' }, { status: 500 });
  }

  try {
    const { id, script, avatarUrl, voiceType = 'female_warm' } = await request.json();
    if (!script || !avatarUrl) {
      return NextResponse.json({ error: 'script and avatarUrl are required' }, { status: 400 });
    }

    const voice = VOICES[voiceType] ?? VOICES.female_warm;

    // 1. Create the talk
    const createRes = await fetch(`${DID_API}/talks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${Buffer.from(didKey + ':').toString('base64')}`,
      },
      body: JSON.stringify({
        source_url: avatarUrl,
        script: {
          type: 'text',
          input: script,
          provider: {
            type: 'microsoft',
            voice_id: voice.voiceId,
          },
        },
        config: {
          fluent: true,
          pad_audio: 0.5,
          stitch: true,
        },
      }),
    });

    if (!createRes.ok) {
      const err = await createRes.json();
      return NextResponse.json({ error: err.message ?? 'D-ID create failed' }, { status: 500 });
    }

    const { id: talkId } = await createRes.json();

    // 2. Poll until done (max 60s)
    let videoUrl: string | null = null;
    for (let attempt = 0; attempt < 24; attempt++) {
      await new Promise(r => setTimeout(r, 2500));

      const pollRes = await fetch(`${DID_API}/talks/${talkId}`, {
        headers: { Authorization: `Basic ${Buffer.from(didKey + ':').toString('base64')}` },
      });
      const poll = await pollRes.json();

      if (poll.status === 'done') {
        videoUrl = poll.result_url;
        break;
      }
      if (poll.status === 'error') {
        return NextResponse.json({ error: 'D-ID generation failed', detail: poll.error }, { status: 500 });
      }
    }

    if (!videoUrl) {
      return NextResponse.json({ error: 'Timed out waiting for video', talkId }, { status: 504 });
    }

    return NextResponse.json({ success: true, id, talkId, videoUrl });
  } catch (err) {
    console.error('Avatar generate error:', err);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}

// GET: Check status of an existing talk
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const didKey = process.env.DID_API_KEY;
  if (!didKey) return NextResponse.json({ error: 'DID_API_KEY not configured' }, { status: 500 });

  const talkId = request.nextUrl.searchParams.get('talkId');
  if (!talkId) return NextResponse.json({ error: 'talkId required' }, { status: 400 });

  const res = await fetch(`${DID_API}/talks/${talkId}`, {
    headers: { Authorization: `Basic ${Buffer.from(didKey + ':').toString('base64')}` },
  });
  return NextResponse.json(await res.json());
}

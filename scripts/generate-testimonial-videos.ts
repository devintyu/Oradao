// Run once to generate all 4 testimonial avatar videos via D-ID.
// Prerequisites:
//   1. Get D-ID API key at https://studio.d-id.com → Settings → API
//   2. Add DID_API_KEY=your_key to .env.local
//   3. Host 4 avatar photos publicly (see AVATAR_URLS below)
//      Free AI faces: https://thispersondoesnotexist.com (refresh for new faces)
//      Upload to: Cloudinary free tier / Supabase Storage / ImgBB
//   4. Run: npx tsx scripts/generate-testimonial-videos.ts
//   5. Videos download to public/videos/ automatically

import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';

// ─── CONFIGURE THESE ─────────────────────────────────────────────────────────
const DID_API_KEY = process.env.DID_API_KEY ?? '';

// Replace with your publicly hosted avatar images
// Tip: screenshot from thispersondoesnotexist.com and upload to imgbb.com
const AVATAR_URLS = {
  sarah:  'https://your-host.com/avatars/sarah.jpg',
  jason:  'https://your-host.com/avatars/jason.jpg',
  luna:   'https://your-host.com/avatars/luna.jpg',
  marcus: 'https://your-host.com/avatars/marcus.jpg',
};
// ─────────────────────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    id: 'sarah',
    voiceId: 'en-US-JennyNeural',
    script: `I've tried everything — budgeting apps, financial coaches, affirmations. Nothing stuck.
Then OraDao showed me I have a severe Metal deficiency in my chart.
My Day Master is Water, and without Metal to produce it, wealth literally can't accumulate.
The moment I understood the elemental pattern, everything clicked.
I stopped blaming myself and started working with my chart instead of against it.`,
  },
  {
    id: 'jason',
    voiceId: 'en-US-GuyNeural',
    script: `I'm a skeptic by nature. Data-driven, analytical.
But OraDao's Da Yun analysis told me I was entering a Metal over Wood cycle —
perfect for structure-building, terrible for creative leaps.
Six months later, my startup pivoted from creative consulting to operations systems.
I didn't plan it. It just happened. And the Oracle had named it before it did.`,
  },
  {
    id: 'luna',
    voiceId: 'en-US-AriaNeural',
    script: `My partner and I did the compatibility reading as a joke on our third date.
We were both laughing until it described our exact dynamic —
my Yin Fire Day Master and his Yang Water creating the candle and ocean pattern.
I bring warmth, he brings depth, but I can extinguish and he can drown.
It was so precise it became a blueprint for our relationship.`,
  },
  {
    id: 'marcus',
    voiceId: 'en-US-DavisNeural',
    script: `I've never told anyone this publicly.
The Oracle's full report named a pattern of self-sabotage at the peak of success.
It called it Water overwhelming Fire in my chart.
Every time I got close to a major breakthrough, something would collapse.
Understanding that this was a structural pattern, not a personal failure, changed how I show up.
Twenty twenty five has been different.`,
  },
];

const AUTH = `Basic ${Buffer.from(DID_API_KEY + ':').toString('base64')}`;
const OUT_DIR = path.join(process.cwd(), 'public', 'videos');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

async function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, res => {
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', reject);
  });
}

async function createTalk(t: typeof TESTIMONIALS[0]): Promise<string> {
  const avatarUrl = AVATAR_URLS[t.id as keyof typeof AVATAR_URLS];
  const res = await fetch('https://api.d-id.com/talks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: AUTH },
    body: JSON.stringify({
      source_url: avatarUrl,
      script: {
        type: 'text',
        input: t.script,
        provider: { type: 'microsoft', voice_id: t.voiceId },
      },
      config: { fluent: true, pad_audio: 0.5, stitch: true },
    }),
  });
  const json = await res.json() as { id: string };
  console.log(`  Created talk ${json.id} for ${t.id}`);
  return json.id;
}

async function pollTalk(talkId: string): Promise<string> {
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 3000));
    const res = await fetch(`https://api.d-id.com/talks/${talkId}`, { headers: { Authorization: AUTH } });
    const json = await res.json() as { status: string; result_url?: string; error?: unknown };
    process.stdout.write(`\r  Polling ${talkId}... ${json.status} (attempt ${i + 1}/30)`);
    if (json.status === 'done' && json.result_url) { console.log(); return json.result_url; }
    if (json.status === 'error') throw new Error(`Talk failed: ${JSON.stringify(json.error)}`);
  }
  throw new Error('Timed out after 90s');
}

async function main() {
  if (!DID_API_KEY) {
    console.error('❌ DID_API_KEY not set in environment. Add it to .env.local');
    process.exit(1);
  }

  console.log('🎬 Generating testimonial avatar videos via D-ID...\n');

  for (const t of TESTIMONIALS) {
    const outFile = path.join(OUT_DIR, `testimonial-${t.id}.mp4`);
    if (fs.existsSync(outFile)) {
      console.log(`✓ ${t.id} already exists, skipping`);
      continue;
    }

    console.log(`→ Generating ${t.id}...`);
    const talkId = await createTalk(t);
    const videoUrl = await pollTalk(talkId);
    console.log(`  Downloading to public/videos/testimonial-${t.id}.mp4`);
    await downloadFile(videoUrl, outFile);
    console.log(`✓ ${t.id} done\n`);
  }

  console.log('\n✅ All videos generated! They are now in /public/videos/');
  console.log('Set TESTIMONIAL_VIDEOS_READY=true in .env.local to enable video playback.');
}

main().catch(console.error);

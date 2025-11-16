import { NextRequest } from 'next/server';

const CATALOG = [
  {
    match: /cat|kitten|felin/i,
    video: {
      url: 'https://cdn.videvo.net/videvo_files/video/free/2017-08/small_watermarked/170504_04_Cat_4k_027_preview.webm',
      title: 'Curious cat close-up'
    }
  },
  {
    match: /ocean|sea|wave|surf/i,
    video: {
      url: 'https://cdn.videvo.net/videvo_files/video/free/2014-08/small_watermarked/Waves_3_Videvo_preview.webm',
      title: 'Slow-motion ocean waves'
    }
  },
  {
    match: /city|neon|cyber|rain/i,
    video: {
      url: 'https://cdn.videvo.net/videvo_files/video/free/2013-08/small_watermarked/Time_Lapse_9_Videvo_preview.webm',
      title: 'Neon city timelapse'
    }
  },
  {
    match: /space|galaxy|nebula|cosmos/i,
    video: {
      url: 'https://cdn.videvo.net/videvo_files/video/free/2015-08/small_watermarked/Time_Lapse_Night_Sky_1_Videvo_preview.webm',
      title: 'Night sky timelapse'
    }
  },
  {
    match: /forest|nature|tree|mountain/i,
    video: {
      url: 'https://cdn.videvo.net/videvo_files/video/free/2013-08/small_watermarked/Forest_Trees_Mountains_Videvo_preview.webm',
      title: 'Forest and mountains'
    }
  }
];

function pickSamples(prompt: string) {
  const lower = prompt.toLowerCase();
  const picks: { url: string; title: string; durationSec?: number }[] = [];
  for (const item of CATALOG) {
    if (item.match.test(lower)) picks.push(item.video);
  }
  if (picks.length === 0) {
    picks.push({
      url: 'https://cdn.videvo.net/videvo_files/video/free/2014-04/small_watermarked/Background_Loop_35_preview.webm',
      title: 'Abstract loop background'
    });
  }
  return picks.slice(0, 4);
}

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    const safePrompt = typeof prompt === 'string' ? prompt : '';
    const videos = pickSamples(safePrompt);
    return new Response(JSON.stringify({ videos }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400 });
  }
}

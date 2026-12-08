/**
 * Netlify Serverless Function: Mandarin TTS Audio Proxy (/api/tts)
 *
 * Keeps the main site's Referrer-Policy at `strict-origin-when-cross-origin`
 * (required for Google AdSense & Analytics attribution) while proxying public
 * Mandarin MP3 endpoints server-side without forwarding browser Referer headers.
 */

const UPSTREAM_TIMEOUT_MS = 4000;

function buildUpstreamCandidates(text, lang) {
  const encoded = encodeURIComponent(text);
  const urls = [];

  if (lang === 'zh-TW') {
    urls.push(
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-TW&client=tw-ob&q=${encoded}`
    );
    urls.push(
      `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`
    );
    return urls;
  }

  const isShortPureWord =
    text.length <= 4 && !/[，。！？、；：,.!?;:\s]/.test(text);
  if (isShortPureWord) {
    urls.push(`https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`);
  }
  urls.push(
    `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encoded}`
  );
  urls.push(
    `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`
  );
  return urls;
}

export async function handler(event) {
  const params = event.queryStringParameters ?? {};
  const rawText = typeof params.text === 'string' ? params.text.trim() : '';
  const lang = params.lang === 'zh-TW' ? 'zh-TW' : 'zh-CN';

  if (!rawText || rawText.length > 180) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: 'Invalid text parameter',
    };
  }

  const candidates = buildUpstreamCandidates(rawText, lang);

  for (const url of candidates) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
      const upstream = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Accept: 'audio/mpeg, audio/*;q=0.9',
        },
      });
      clearTimeout(timer);

      if (!upstream.ok) continue;

      const arrayBuffer = await upstream.arrayBuffer();
      if (arrayBuffer.byteLength < 256) continue;

      return {
        statusCode: 200,
        isBase64Encoded: true,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=86400, s-maxage=604800',
          'X-Content-Type-Options': 'nosniff',
        },
        body: Buffer.from(arrayBuffer).toString('base64'),
      };
    } catch {
      clearTimeout(timer);
    }
  }

  return {
    statusCode: 502,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    body: 'TTS upstream unavailable',
  };
}

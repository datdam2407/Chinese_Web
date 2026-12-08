import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Local dev mirror of netlify/functions/tts.mjs so `/api/tts` behaves identically
 * during local preview while keeping Referrer-Policy at strict-origin-when-cross-origin.
 */
function localTtsProxyPlugin(): Plugin {
  return {
    name: 'local-tts-proxy',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res, next) => {
        if (req.method !== 'GET') return next();
        const url = new URL(req.url ?? '', 'http://localhost');
        const text = (url.searchParams.get('text') ?? '').trim();
        const lang = url.searchParams.get('lang') === 'zh-TW' ? 'zh-TW' : 'zh-CN';

        if (!text || text.length > 180) {
          res.statusCode = 400;
          res.end('Invalid text');
          return;
        }

        const encoded = encodeURIComponent(text);
        const isShortPureWord =
          text.length <= 4 && !/[，。！？、；：,.!?;:\s]/.test(text);
        const candidates =
          lang === 'zh-TW'
            ? [
                `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-TW&client=tw-ob&q=${encoded}`,
                `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`,
              ]
            : [
                ...(isShortPureWord
                  ? [`https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`]
                  : []),
                `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encoded}`,
                `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`,
              ];

        for (const upstreamUrl of candidates) {
          try {
            const upstream = await fetch(upstreamUrl, {
              headers: {
                'User-Agent':
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                Accept: 'audio/mpeg, audio/*;q=0.9',
              },
            });
            if (!upstream.ok) continue;
            const buf = Buffer.from(await upstream.arrayBuffer());
            if (buf.byteLength < 256) continue;
            res.statusCode = 200;
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=3600');
            res.end(buf);
            return;
          } catch {
            // Try next upstream candidate
          }
        }

        res.statusCode = 502;
        res.end('TTS upstream unavailable');
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localTtsProxyPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    // HMR can be disabled via DISABLE_HMR env var when running automated edits.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // ★ あなたのCloudflare PagesのURL（末尾のスラッシュなし）を指定
  site: 'https://my-game-site-2mz.pages.dev',
  integrations: [sitemap()],
});
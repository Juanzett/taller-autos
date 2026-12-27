import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://turbo-garage-lab.web.app',
  output: 'static',
  build: {
    format: 'directory',
  },
});

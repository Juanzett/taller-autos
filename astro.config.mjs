import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://taller-autos.juan-nunez00.workers.dev',
  output: 'static',
  build: {
    format: 'directory',
  },
});

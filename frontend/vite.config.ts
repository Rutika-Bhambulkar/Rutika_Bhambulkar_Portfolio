
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Rutika_Bhambulkar_Portfolio/',
  server: {
    port: 5173
  }
});

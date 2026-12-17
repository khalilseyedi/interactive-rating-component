import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    base: '/interactive-rating-component/',
    plugins: [
        tailwindcss(),
    ],
})
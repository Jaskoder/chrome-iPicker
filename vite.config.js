import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import {resolve} from 'path'

export default defineConfig({
    plugins : [react()],
    build : {
        outDir : 'dist',
        rollupOptions : {
            input : {
                popup : resolve(__dirname, 'src/popup/index.html'),
                content : resolve(__dirname, 'src/content/content.jsx'),
            }, output : {
                entryFileNames : 'scripts/[name].js',
                chunkFileNames : '[name].js',
                assetFileNames : 'assets/[name].js'
            },
        },
    },
})
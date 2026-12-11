import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';

const legacyMixManifest = {
    name: 'legacy-mix-manifest',
    closeBundle() {
        const manifest = {
            '/js/app.js': '/js/app.js',
            '/css/main.css': '/css/main.css',
        };

        writeFileSync(
            resolve(process.cwd(), 'public/mix-manifest.json'),
            JSON.stringify(manifest, null, 2) + '\n'
        );
    },
};

export default defineConfig({
    base: '/',
    plugins: [legacyMixManifest],
    build: {
        outDir: 'public',
        emptyOutDir: false,
        cssCodeSplit: false,
        rollupOptions: {
            input: {
                app: resolve(process.cwd(), 'resources/js/app.js'),
                main: resolve(process.cwd(), 'resources/css/main.css'),
            },
            output: {
                entryFileNames: 'js/[name].js',
                chunkFileNames: 'js/[name].js',
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                        return 'css/main.css';
                    }

                    return 'assets/[name][extname]';
                },
            },
        },
    },
});

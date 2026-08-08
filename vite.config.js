import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createReadStream, existsSync, statSync } from 'node:fs'
import path from 'node:path'

// Vite's SPA fallback normally turns nested static sites such as
// /taihang-xu/ into the portfolio homepage. Serve a directory's own
// index.html first so every embedded case-study site keeps its routes.
function nestedStaticSites() {
  const attachDirectoryIndex = (middlewares, siteRoot) => {
    const root = path.resolve(siteRoot)
    const rootPrefix = `${root}${path.sep}`

    middlewares.use((request, response, next) => {
      if (!request.url || !['GET', 'HEAD'].includes(request.method || 'GET')) {
        next()
        return
      }

      let pathname
      try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
      } catch {
        next()
        return
      }

      const requestedDirectory = path.resolve(root, `.${pathname}`)
      if (!requestedDirectory.startsWith(rootPrefix) || !existsSync(requestedDirectory)) {
        next()
        return
      }

      if (!statSync(requestedDirectory).isDirectory()) {
        next()
        return
      }

      const indexFile = path.join(requestedDirectory, 'index.html')
      if (!existsSync(indexFile)) {
        next()
        return
      }

      response.statusCode = 200
      response.setHeader('Content-Type', 'text/html; charset=utf-8')
      if (request.method === 'HEAD') {
        response.end()
        return
      }
      createReadStream(indexFile).pipe(response)
    })
  }

  return {
    name: 'nested-static-sites',
    configureServer(server) {
      attachDirectoryIndex(server.middlewares, server.config.publicDir)
    },
    configurePreviewServer(server) {
      const outputDirectory = path.resolve(server.config.root, server.config.build.outDir)
      attachDirectoryIndex(server.middlewares, outputDirectory)
    },
  }
}

export default defineConfig({
  // Use relative asset paths so the site also works under
  // https://<username>.github.io/adrian-portfolio/
  base: './',
  plugins: [nestedStaticSites(), react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
})

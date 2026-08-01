import { createServer, preview } from 'vite'

const expectedRoutes = [
  ['/', 'id="root"'],
  ['/automotive-lighting/', 'OWN<br/>THE <em>NIGHT.'],
  ['/automotive-lighting/shop', '"pathname":"/automotive-lighting/shop"'],
  ['/taihang-xu/', 'taihang-logo.svg'],
]

async function verifyServer(label, server) {
  const address = server.httpServer?.address()
  if (!address || typeof address === 'string') {
    throw new Error(`Could not determine the ${label} server port.`)
  }

  for (const [route, expectedMarker] of expectedRoutes) {
    const origin = `http://127.0.0.1:${address.port}`
    const response = await fetch(`${origin}${route}`)
    const html = await response.text()

    if (!response.ok || !html.includes(expectedMarker)) {
      throw new Error(
        `${label} ${route} returned status ${response.status} without ` +
        `the expected marker ${JSON.stringify(expectedMarker)}.`,
      )
    }

    console.log(`OK [${label}] ${route}`)
  }
}

const developmentServer = await createServer({
  server: { host: '127.0.0.1', port: 0, strictPort: false },
})

try {
  await developmentServer.listen()
  await verifyServer('dev', developmentServer)
} finally {
  await developmentServer.close()
}

const previewServer = await preview({
  preview: { host: '127.0.0.1', port: 0, strictPort: false },
})

try {
  await verifyServer('preview', previewServer)
} finally {
  await previewServer.close()
}

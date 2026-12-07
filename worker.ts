import { onRequestGet as getContact, onRequestPost as postContact } from './functions/api/contact'
import { onRequestGet as getApplication, onRequestPost as postApplication } from './functions/api/apply'

type WorkerEnv = {
  ASSETS: { fetch(request: Request): Promise<Response> }
  [key: string]: unknown
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/contact') {
      const context = { request, env }
      return request.method === 'GET' ? getContact(context) : postContact(context)
    }

    if (url.pathname === '/api/apply') {
      const context = { request, env }
      return request.method === 'GET' ? getApplication(context) : postApplication(context)
    }

    return env.ASSETS.fetch(request)
  },
}

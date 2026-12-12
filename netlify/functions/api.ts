import api from '../../src/worker/api'

// Serves the site's /api/* routes on Netlify.
export default (req: Request) => api.fetch(req)

export const config = {
  path: '/api/*',
}

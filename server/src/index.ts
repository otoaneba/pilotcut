import Fastify from "fastify"

const fastify = Fastify({
  logger: true
})

fastify.get('/health', async () => ({ ok: true }))

fastify.listen({ port: 3000 }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})
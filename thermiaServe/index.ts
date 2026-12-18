
// cr.randomBytes(3).toString('base64')

const { randomBytes } = await import('node:crypto')

/**

Technician
----------
id
name


ActivationCode
--------------
id
technician_id
code_hash
expires_at
used_at

 */

type Technician = { id: string, name: string }
type activationCode = { id: string, technician_id: string, code_hash: string, expires_at: Date, used_at: Date }

const technician = {
  "0" : {"id": 0, name: "Grumpy Bob"},
  "1" : {"id": 1, name: "Miss Chocolat"},
  "2" : {"id": 2, name: "_ Tetsuo _"},
}

const activationCode = {
}


const createToken = ()  => {
  const hasher = new Bun.CryptoHasher("sha256", "<should-be-in-secrets>")
  const token = randomBytes(32).toString('base64url')
  hasher.update(token)
  const hashedToken = hasher.digest()
  return [ token, hashedToken ]
}

  
const payloadClassErr = (status: string) => ({ status })
const emptyBody = payloadClassErr("empty-body")
const emptyDocument = payloadClassErr("empty-document")
const documentNotObject = payloadClassErr("not-an-object")
const keyMissing = payloadClassErr("key-missing")
const validDocument = (badgeNumber: string) => ({ status: "valid", badgeNumber })


type BadgePayloadClass =
| typeof emptyBody
| typeof emptyDocument
| typeof documentNotObject
| typeof keyMissing
| ReturnType<typeof validDocument>


const classifyBadgeToken
  : (request: Bun.BunRequest) => Promise<BadgePayloadClass>
  = async request => {
  if (!request.body) {
    return emptyBody
  }
  const document = await request.json()
  if (!document){
    return emptyDocument
  }
  if (typeof document !== 'object') {
    return documentNotObject
  }
  if ("badgeNumber" in document &&
    typeof document.badgeNumber === 'string') {
    const {badgeNumber} = document
    return validDocument(badgeNumber)
  }
  else {
    return keyMissing
  }
}

const cannedResponse = {
  badRequest: (reason: string) =>
    new Response(`400 Bad Request: ${reason}`, { status: 400 })
}


// TODO : properly classify "document" (or req ?) and switch on type
const badgeToToken = async (request: Bun.BunRequest) => {
  const classified = await classifyBadgeToken(request)
  if(!request){
    return new Response("Wahou: no request ?", { status: 400 })
  }
  const { badRequest } = cannedResponse
  switch (classified.status) {
    case 'empty-body':
      return badRequest("Body Empty")
    case 'empty-document':
      return badRequest("Empty Document")
    case 'not-an-object':
      return badRequest("Document not an object")
    case 'key-missing':
      return badRequest("Missing badge number in payload")
    case 'valid':
      return new Response("Hip Hip")
    default:
      return new Response("Unspeakable Horrors", { status: 500 })
  }
}


const server = Bun.serve({
  hostname: '0.0.0.0',
  port: 3000,
  routes: {
    '/': () => new Response('bun!'),
    '/auth/qr': {
      POST: async req => {
        console.log('Got a thing')
        return new Response(`${4+4}`)
      }
    },
    '/auth/badge': async req => {
        return badgeToToken(req)
    }
  }
})


console.log(`Thermia Server running on ${server.url}`)

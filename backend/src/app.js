import 'dotenv/config'
import express from 'express'
import { Server } from 'socket.io'
import { createServer } from 'node:http'
import cors from 'cors'
import dispositivosRoutes from './routes/dispositivos.js'
import panelRoutes from './routes/panel.js'
import lecturasRoutes from './routes/lecturas.js'
import { iniciarSockets } from './sockets/index.js'
import { iniciarSimulador } from './simulador/simulador.js'

const app = express()
const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
})
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.set('io', io)
app.use('/api/dispositivos', dispositivosRoutes)
app.use('/api/panel', panelRoutes)
app.use('/api/lecturas', lecturasRoutes)

app.get('/', (req, res) => {
  res.send('API Demo IoT funcionando')
})

iniciarSockets(io)

if (process.env.USAR_SIMULADOR === 'true') {
  iniciarSimulador(io) 
}

server.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
})

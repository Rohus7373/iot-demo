import 'dotenv/config'
import express from 'express'
import { Server } from 'socket.io'
import { createServer } from 'node:http'
import cors from 'cors'
import pool from './config/db.js'
import dispositivosRoutes from './routes/dispositivos.js'

const app = express()
const server = createServer(app)
const io = new Server(server,{
  cors:{
    origin: '*',
    methods: ['GET', 'POST', 'PUT','DELETE']
  }
})
const port = process.env.PORT || 3000

app.use(cors());
app.use(express.json());
app.use('/api/dispositivos', dispositivosRoutes);

app.get('/',(req,res) =>{
  res.send('API Demo IoT funcionando')
});

io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id)

    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id)
    })
})

server.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
});


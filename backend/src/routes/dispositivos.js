import express from 'express'
import Dispositivos from '../services/dispositivos.js'

const router = express.Router()
const disposivosService = new Dispositivos()

router.get('/',async (req,res)=>{
    try{
        const dispositivos = await disposivosService.obtenerDispositivos()
        res.json(dispositivos)
    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }
});

router.get('/:id', async (req,res) =>{
    try{
        const dispositivoId = await disposivosService.obtenerDispositivoId(req.params.id)
        if(!dispositivoId){
            return res.status(404).json({
                mensaje: 'Dispositivo no encontrado'
            })
        }
        res.json(dispositivoId)
    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }
})

router.post('/', async (req,res) =>{
    try{
        const insert = await disposivosService.insertarDispositivo(req.body)
        res.status(201).json({
            id: insert.insertId,
            mensaje: 'Dispositivo creado'
        })
    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }
})

router.put('/:id', async (req,res) =>{
    try{
        const update = await disposivosService.actualizarDispositivo(req.params.id , req.body)
        
        if (update.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Dispositivo no encontrado'
            })
        }

        res.json({
            mensaje: 'Dispositivo actualizado'
        })
    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }
})

router.delete('/:id', async (req,res) =>{
    try{
        const eliminar = await disposivosService.eliminarDispositivo(req.params.id)

        if (eliminar.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Dispositivo no encontrado'
            })
        }

        res.json({
            mensaje: 'Dispositivo eliminado'
        })
    }catch(error){
          res.status(500).json({
            error:error.message
        })
    }
})

export default router
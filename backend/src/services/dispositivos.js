import pool from '../config/db.js'

export default class disposivosService{
    async obtenerDispositivos(){
        const [dispositivos] = await pool.query('SELECT * FROM dispositivos');
        return dispositivos
    }

    async obtenerDispositivoId(id){
        const [dispositivoId] = await pool.query('SELECT * FROM dispositivos WHERE id_dispositivo = ?',[id]);
        
        if(dispositivoId.length === 0){
            return null
        }

        return dispositivoId[0]
    }

    async insertarDispositivo(datos){
        const {codigo_dis,nombre_dis,tipo_dis,unidad_dis,ubicacion_dis} = datos
        const [insert] = await pool.query('INSERT INTO dispositivos(codigo_dis,nombre_dis,tipo_dis,unidad_dis,ubicacion_dis) VALUES (?,?,?,?,?)',
            [codigo_dis,nombre_dis,tipo_dis,unidad_dis,ubicacion_dis]
        );
        const valorInicial = { LUZ: 'APAGADA', TEMPERATURA: '22', EMERGENCIA: 'NORMAL' }[tipo_dis]
        await pool.query('INSERT INTO estados (id_dispositivo, valor_est, conectado_est) VALUES (?, ?, 1)',
            [insert.insertId, valorInicial]
        )

        return insert
    }

    async actualizarDispositivo(id, datos){
        const {nombre_dis, activo_dis, ubicacion_dis} = datos
        const [update] = await pool.query('UPDATE dispositivos SET nombre_dis = ?, activo_dis = ?, ubicacion_dis = ? WHERE id_dispositivo = ?',
            [nombre_dis, activo_dis, ubicacion_dis,id]
        );

        return update
    }

    async eliminarDispositivo(id){
        const [eliminar] = await pool.query('DELETE FROM dispositivos WHERE id_dispositivo = ?', 
            [id]
        );

        return eliminar
    }
}

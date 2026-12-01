import knex from 'knex'
import pool from '../config/db.js'

const db = knex(pool)

export default db

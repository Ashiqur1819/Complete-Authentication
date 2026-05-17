import {Pool} from "pg"
import config from "../config/env"

const pool = new Pool({
    connectionString: config.connectionString
})

const initDB = async () => {

}

export {pool, initDB}

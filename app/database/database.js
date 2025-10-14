import Sequalize from 'sequelize'
import dotenvFlow from 'dotenv-flow'

dotenvFlow.config()

const sequalize = new Sequalize(
    process.env.DB_NAME,
    process.env.DB_USER, 
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        storage: process.env.DB_STORAGE,
        dialectOptions: {}
    }
)

export default sequalize

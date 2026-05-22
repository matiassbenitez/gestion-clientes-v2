import app from './index.js'
import dotenv from 'dotenv'
import sequelize from './config/sequelize.js'
import './config/db.js'
import userService from './services/userService.js'
import './models/associations.js'
import { Umzug, SequelizeStorage } from 'umzug'
import path from 'path' 
import { fileURLToPath } from 'url'

dotenv.config()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000
const host = '0.0.0.0';
app.set('view engine', 'ejs')
app.set('views', './src/views')

// 👇 Config Umzug acá mismo
const umzug = new Umzug({
  migrations: {
    glob: 'migrations/*.js',
    cwd: path.join(__dirname, '..')
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});

async function startServer() {
  try {
    await sequelize.authenticate()
    console.log('✅ Conexión a la base de datos establecida correctamente.')

    console.log('🔄 Ejecutando migraciones...')
    const migrations = await umzug.up()
    if (migrations.length > 0) {
      console.log('✨ Migraciones aplicadas:', migrations.map(m => m.name))
    } else {
      console.log('🎉 Base de datos al día')
    }

    const userCount = await userService.countUsers()
    if (userCount === 0) {
      app.locals.isSetupRequired = true
      console.log('⚠ No admin user found. Please set up an admin user by sending a POST request to /setup with username and password in the body.')
    } else {
      app.locals.isSetupRequired = false
      console.log('✅ Admin user exists. You can log in normally.')
    }
    
    app.listen(PORT, host, () => {
      console.log(`Running en http://localhost:${PORT}`)
      console.log(`Servidor escuchando en ${host}:${PORT}`);
    })
  } catch (err) {
    console.error('❌ Error iniciando el servidor:', err)
    process.exit(1)
  }
}

startServer()
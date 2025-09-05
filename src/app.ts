import express from 'express'
import cors from 'cors'
import TarefaRouter from './routes/tarefa.routes'
import AuthRouter from './routes/auth.routes'
import JWT from './middlewares/jwt'

const app = express()
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use('/tarefas', JWT, TarefaRouter)
app.use('/auth', AuthRouter)

export default app

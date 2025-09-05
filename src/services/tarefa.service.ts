import { PrismaClient } from '@prisma/client'
import { ITarefa } from '../interfaces/tarefa.interface'

const prisma = new PrismaClient()

enum Status {
  fazer = 'A Fazer',
  progresso = 'Em Progresso',
  concluido = 'Concluído',
}
export default class TarefaService {
  async listar() {
    const fazer: ITarefa[] = []
    const progresso: ITarefa[] = []
    const concluido: ITarefa[] = []
    const tarefas: ITarefa[] = await prisma.tarefa.findMany({
      orderBy: { createdAt: 'desc' },
    })
    tarefas.map((tarefa) => {
      switch (tarefa.status) {
        case Status.fazer:
          fazer.push(tarefa)
          break
        case Status.progresso:
          progresso.push(tarefa)
          break
        case Status.concluido:
          concluido.push(tarefa)
          break
      }
    })
    return {
      fazer,
      progresso,
      concluido,
    }
  }

  async buscarPorId(id: number) {
    return await prisma.tarefa.findUnique({ where: { id } })
  }

  async criar(dados: ITarefa) {
    dados.vencimento = new Date(dados.vencimento)
    return await prisma.tarefa.create({ data: dados })
  }

  async atualizar(id: number, dados: ITarefa, status: number) {
    if (status === 1) dados.status = Status.fazer
    if (status === 2) dados.status = Status.progresso
    if (status === 3) dados.status = Status.concluido
    dados.vencimento = new Date(dados.vencimento)
    return await prisma.tarefa
      .update({ where: { id }, data: dados })
      .catch((err) => {
        console.log(err)
        return err
      })
  }

  async deletar(id: number) {
    return await prisma.tarefa
      .delete({ where: { id } })
      .then(() => true)
      .catch(() => false)
  }
}

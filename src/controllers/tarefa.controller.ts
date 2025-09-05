import { Request, Response } from 'express'
import TarefaService from '../services/tarefa.service'

class TarefaController {
  async listarTarefas(req: Request, res: Response) {
    const tarefas = await new TarefaService().listar()
    res.json(tarefas)
  }

  async buscarTarefaPorId(req: Request, res: Response) {
    const id = Number(req.params.id)
    const tarefa = await new TarefaService().buscarPorId(id)
    tarefa
      ? res.json(tarefa)
      : res.status(404).json({ erro: 'Tarefa não encontrada' })
  }

  async criarTarefa(req: Request, res: Response) {
    const dados = req.body
    const nova = await new TarefaService().criar(dados)
    res.status(201).json(nova)
  }

  async atualizarTarefa(req: Request, res: Response) {
    const id = Number(req.params.id)
    console.log(req.body)

    const dados = req.body
    const tarefaAtualizada = await new TarefaService().atualizar(
      id,
      dados.tarefa,
      dados.coluna
    )
    tarefaAtualizada
      ? res.json(tarefaAtualizada)
      : res.status(404).json({ erro: 'Tarefa não encontrada' })
  }

  async deletarTarefa(req: Request, res: Response) {
    const id = Number(req.params.id)
    const ok = await new TarefaService().deletar(id)
    ok
      ? res.status(204).send()
      : res.status(404).json({ erro: 'Tarefa não encontrada' })
  }
}

export default new TarefaController()

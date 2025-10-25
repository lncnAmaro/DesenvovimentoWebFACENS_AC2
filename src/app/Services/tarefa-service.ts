import { Injectable } from '@angular/core';

export interface Tarefa {
    id: number
    data: Date
    titulo: string
    conteudo: string
    concluida: boolean
    clicado: boolean
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = []
  private adiciona: number = 1

  listar(): Tarefa[] {
    return this.tarefas
  }

  adicionar(t: Tarefa): void {
    t.id = this.adiciona++
    this.tarefas.push(t);
  }

  remover(id: number): void {
    const i = this.tarefas.findIndex(t => t.id === id);
    if (i >= 0) this.tarefas.splice(i, 1);
  }

  marcarConcluida(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
    }
  }
}

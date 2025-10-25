import { Component } from '@angular/core';
import { Tarefa, TarefaService } from '../Services/tarefa-service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-tarefas',
  imports: [RouterLink, CommonModule],
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css',
})
export class ListaTarefas { 
  listaTarefas: Tarefa[] = []
  qntConcluidas: number = 0
  qntPendentes: number = 0
  clicado = false;

  constructor(private tarefa: TarefaService) {
    this.listaTarefas = this.tarefa.listar()

    if (this.qntPendentes === 0)
      this.qntPendentes = this.listaTarefas.length;
  }

  remover(id: number) {
    this.tarefa.remover(id);
  }

  concluir(id: number): void {
    const tarefa = this.listaTarefas.find(t => t.id === id);
    if (tarefa && !tarefa.clicado) {
      this.tarefa.marcarConcluida(id);
      tarefa.clicado = true;
      this.qntConcluidas++;
      this.qntPendentes = this.listaTarefas.length - this.qntConcluidas;
    }
  }
}
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../Services/tarefa-service';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})
export class CadastrarTarefa {

  id? = ''
  data = new Date()
  titulo = ''
  conteudo = ''

  constructor(private tarefa: TarefaService) {

  }
  adicionarTarefa() {
    this.tarefa.adicionar({
      titulo: this.titulo,
      data: new Date,
      conteudo: this.conteudo,
      concluida: false,
      id: 0,
      clicado: false
    })
  }
}
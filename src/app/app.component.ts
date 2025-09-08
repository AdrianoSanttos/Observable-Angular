import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LivroService } from './livros/livro.service';
import { LivroModel } from './livros/livro.model';
import { LivroComponent } from './livros/livro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, LivroComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  livroSelecionado = '';
  livros: LivroModel[] = [];
  sucesso: boolean = false;

  //Instancia o serviço que irá adicionar o livro
  constructor(private readonly service: LivroService) {}

  ngOnInit(): void {
    // Carrega livros ao iniciar
    this.livros = this.service.getLivros();
  }

  adicionarLivro() {
    if (!this.livroSelecionado.trim()) return;
    this.service.adicionarLivro(this.livroSelecionado);
    this.livros = this.service.getLivros();
    this.sucesso = true;
    setTimeout(() => (this.sucesso = false), 1500);
    this.livroSelecionado = '';
  }

  //Exemplo de observable
  // private timer$ = new Observable<string>((sub) => {
  //   setTimeout((): void => {
  //     sub.next('Aqui é meu subscribe');
  //   });
  // });

  removerLivro(id: number) {
    this.service.removerLivro(id);
    this.livros = this.service.getLivros();
  }
}

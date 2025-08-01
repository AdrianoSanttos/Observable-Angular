import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, Subscriber } from 'rxjs';
import { LivroComponent } from './livros/livro.component';
import { LivroService } from './livros/livro.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, LivroComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  livroSelecionado = '';

  //Instancia o serviço que irá adicionar o livro
  constructor(private service: LivroService) {}

  ngOnInit(): void {
    this.timer$.subscribe((x) => {
      console.log(x);
    });
    // this.timer.then((retorno) => {
    //   console.log(retorno);
    // });
  }

  adicionarLivro() {
    //Chama o serviço que irá adicionar o livro
    this.service.adicionarLivro(this.livroSelecionado);

    this.livroSelecionado = '';
  }

  //Exemplo de observable
  private timer$ = new Observable<string>((sub) => {
    setTimeout((): void => {
      sub.next('Aqui é meu subscribe');
    });
  });

  //Exemplo de promisse Timer
  // private timer = new Promise<string>((resolve): void => {
  //   setTimeout((): void => {
  //     resolve('Aqui é minha promise');
  //   }, 5000);
  // });
}

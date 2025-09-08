import { Injectable } from '@angular/core';
import { LivroModel } from './livro.model';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LivroService {
  private livros: LivroModel[] = [];
  getLivros() {
    return [...this.livros];
  }
  //Observable
  private livroAdicionado$ = new BehaviorSubject<number>(0);

  obterLivroQuantidade() {
    return this.livroAdicionado$.asObservable();
  }

  adicionarLivro(livro: string) {
    const livroAdicionar: LivroModel = {
      Nome: livro,
      Id: this.livros.length + 1,
    };
    //Adiciona na lista
    this.livros.push(livroAdicionar);
    //Observable
    this.livroAdicionado$.next(this.livros.length);
  }

  removerLivro(id: number) {
    this.livros = this.livros.filter((livro: LivroModel) => livro.Id !== id);
    this.livroAdicionado$.next(this.livros.length);
  }
}

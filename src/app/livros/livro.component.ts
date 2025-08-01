import { Component } from '@angular/core';
import { LivroService } from './livro.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-livro',
  standalone: true,
  templateUrl: './livro.component.html',
  imports: [AsyncPipe],
})
export class LivroComponent {
  livroQuantidade$;

  constructor(protected service: LivroService) {
    this.livroQuantidade$ = service.obterLivroQuantidade();
  }
}

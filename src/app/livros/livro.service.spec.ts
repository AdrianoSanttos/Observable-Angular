import { LivroService } from './livro.service';

describe('LivroService', () => {
  let service: LivroService;

  beforeEach(() => {
    service = new LivroService();
  });

  it('deve iniciar com zero livros', () => {
    expect(service.getLivros().length).toBe(0);
  });

  it('deve adicionar um livro corretamente', () => {
    service.adicionarLivro('Angular na Prática');
    const livros = service.getLivros();
    expect(livros.length).toBe(1);
    expect(livros[0].Nome).toBe('Angular na Prática');
  });

  it('deve remover um livro pelo id', () => {
    service.adicionarLivro('Livro 1');
    service.adicionarLivro('Livro 2');
    const idParaRemover = service.getLivros()[0].Id;
    service.removerLivro(idParaRemover);
    const livros = service.getLivros();
    expect(livros.length).toBe(1);
    expect(livros[0].Nome).toBe('Livro 2');
  });

  it('deve atualizar o contador de livros ao adicionar', (done) => {
    service.obterLivroQuantidade().subscribe(qtd => {
      if (qtd === 1) {
        expect(qtd).toBe(1);
        done();
      }
    });
    service.adicionarLivro('Novo Livro');
  });

  it('deve atualizar o contador de livros ao remover', (done) => {
    service.adicionarLivro('Livro 1');
    service.adicionarLivro('Livro 2');
    const idParaRemover = service.getLivros()[0].Id;
    service.obterLivroQuantidade().subscribe(qtd => {
      if (qtd === 1) {
        expect(qtd).toBe(1);
        done();
      }
    });
    service.removerLivro(idParaRemover);
  });

  it('deve retornar a lista de livros (getLivros)', () => {
    const livros = service.getLivros();
    expect(Array.isArray(livros)).toBeTrue();
  });

  it('deve instanciar o serviço', () => {
    const s = new LivroService();
    expect(s).toBeTruthy();
  });
});

import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LivroService } from './livros/livro.service';
import { LivroComponent } from './livros/livro.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { of } from 'rxjs';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let mockService: jasmine.SpyObj<LivroService>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('LivroService', [
      'getLivros',
      'adicionarLivro',
      'removerLivro',
      'obterLivroQuantidade'
    ]);
    mockService.getLivros.and.returnValue([]);
    mockService.obterLivroQuantidade.and.returnValue(of(0));

    await TestBed.configureTestingModule({
      imports: [AppComponent, CommonModule, FormsModule, LivroComponent],
      providers: [{ provide: LivroService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve ser criado', () => {
    expect(component).toBeTruthy();
  });

  it('deve chamar adicionarLivro do serviço ao adicionar', () => {
    component.livroSelecionado = 'Novo Livro';
    component.adicionarLivro();
    expect(mockService.adicionarLivro).toHaveBeenCalledWith('Novo Livro');
  });

  it('deve chamar removerLivro do serviço ao remover', () => {
    component.removerLivro(1);
    expect(mockService.removerLivro).toHaveBeenCalledWith(1);
  });

  it('não deve adicionar livro se o nome estiver vazio', () => {
    component.livroSelecionado = '   ';
    component.adicionarLivro();
    expect(mockService.adicionarLivro).not.toHaveBeenCalled();
  });

  it('deve chamar ngOnInit', () => {
    component.livros = [ { Id: 1, Nome: 'Teste' } ];
    component.ngOnInit();
    expect(component.livros).toEqual([]);
  });

  it('deve definir sucesso como false após 1500ms ao adicionar livro', fakeAsync(() => {
    component.livroSelecionado = 'Livro Teste';
    component.adicionarLivro();
    expect(component.sucesso).toBeTrue();
    tick(1500);
    expect(component.sucesso).toBeFalse();
  }));
});

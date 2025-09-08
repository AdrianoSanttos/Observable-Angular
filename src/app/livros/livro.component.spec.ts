import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LivroComponent } from './livro.component';
import { LivroService } from './livro.service';
import { of } from 'rxjs';
import { AsyncPipe } from '@angular/common';

describe('LivroComponent', () => {
  let component: LivroComponent;
  let fixture: ComponentFixture<LivroComponent>;
  let mockService: jasmine.SpyObj<LivroService>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('LivroService', ['obterLivroQuantidade']);
    mockService.obterLivroQuantidade.and.returnValue(of(5));

    await TestBed.configureTestingModule({
      imports: [LivroComponent, AsyncPipe],
      providers: [{ provide: LivroService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(LivroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve ser criado', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir a quantidade de livros do serviço', () => {
    expect(component.livroQuantidade$).toBeTruthy();
    // O valor mockado é 5
    component.livroQuantidade$.subscribe((qtd: number) => {
      expect(qtd).toBe(5);
    });
  });

   it('deve instanciar o LivroComponent', () => {
    const mockService = { obterLivroQuantidade: () => ({}) };
    const c = new LivroComponent(mockService as any);
    expect(c).toBeTruthy();
  });
});

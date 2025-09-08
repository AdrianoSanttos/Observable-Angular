# Observable-Angular

Uma aplicação Angular moderna para demonstração de conceitos de Observables, reatividade e manipulação de listas em tempo real.

## ✨ Visão Geral
Este projeto simula uma pequena biblioteca digital, onde é possível cadastrar livros, visualizar a quantidade total em tempo real e remover itens individualmente. O contador e a lista são atualizados de forma reativa, utilizando os recursos do RxJS e Angular.

## 🚀 Tecnologias Utilizadas
- **Angular 20+**
- **RxJS 7+**
- **TypeScript 5+**
- **SCSS**

## 📦 Instalação
1. Clone o repositório:
	```sh
	git clone https://github.com/AdrianoSanttos/Observable-Angular.git
	cd Observable-Angular
	```
2. Instale as dependências:
	```sh
	npm install
	```

## ▶️ Como Executar
Execute o servidor de desenvolvimento:
```sh
npm start
```
Acesse em seu navegador: [http://localhost:4200](http://localhost:4200)

## 🛠️ Build para Produção
Para gerar os arquivos otimizados para produção:
```sh
npm run build
```
Os arquivos finais estarão em `dist/demo`.

## 📚 Funcionalidades
- Cadastro de livros com nome personalizado
- Contador reativo de livros cadastrados
- Listagem dos livros cadastrados
- Remoção individual de livros
- Interface moderna, responsiva e amigável

## 💡 Conceitos Demonstrados
- Uso de **Observables** e **BehaviorSubject** para atualização reativa
- Componentização e boas práticas Angular
- Manipulação de listas e eventos
- Estilização com SCSS

## Screenshots

Main Page

<p align="center">
  <img src="./docs/page.jpg" alt="Main Page" width="100%">
</p>

Karma | Jasmine

<p align="center">
  <img src="./docs/karma.jpg" alt="Main Page" width="100%">
</p>

Coverage

<p align="center">
  <img src="./docs/test.jpg" alt="Main Page" width="100%">
</p>

## 👨‍💻 Autor
Adriano Santos

## 📝 Licença
Este projeto é livre para fins de estudo e demonstração.

---

> Projeto criado para fins de aprendizado, entrevistas e demonstração de boas práticas com Angular e Observables.
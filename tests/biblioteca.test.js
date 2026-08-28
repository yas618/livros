import {
    livroExiste,
    livroDisponivel,
    listarLivros,
    contarLivros,
    obterInformacoes,
    calcularTaxaAtraso,
} from '../src/biblioteca.js';

describe('Biblioteca CodeVerse', () => {
    describe('Livros', () => {
        it('deve possuir livros cadastrados', () => {
            const livros = listarLivros();

            expect(livros.length).toBeTruthy();
        });

        it('deve possuir exatamente 5 livros cadastrados', () => {
            const livros = listarLivros();

            expect(livros).toHaveLength(5);
        });

        it('deve encontrar um livro específico', () => {
            expect(livroExiste('É Assim que Acaba')).toBe(true);
        });

        it('deve conter o título de um livro na biblioteca', () => {
            const livros = listarLivros();
            const titulos = livros.map((livro) => livro.titulo);

            expect(titulos).toContain('Percy Jackson e o Ladrão de Raios');
        });

        it('não deve encontrar um livro inexistente', () => {
            expect(livroExiste('O Livro que Não Existe')).toBe(false);
        });
    });

    describe('Disponibilidade', () => {
        it('deve identificar um livro disponível', () => {
            expect(livroDisponivel('É Assim que Acaba')).toBeTruthy();
        });

        it('não deve considerar um livro emprestado como disponível', () => {
            expect(livroDisponivel('One Piece, Vol. 1')).toBeFalsy();
        });

        it('não deve considerar um livro inexistente como disponível', () => {
            expect(livroDisponivel('O Livro que Não Existe')).toBeFalsy();
        });
    });

    describe('Quantidade de livros', () => {
        it('deve informar corretamente a quantidade de livros', () => {
            expect(contarLivros()).toBe(5);
        });

        it('deve ter uma quantidade coerente com a lista de livros', () => {
            expect(contarLivros()).toBe(listarLivros().length);
        });
    });

    describe('Informações da biblioteca', () => {
        it('deve possuir o nome esperado', () => {
            const informacoes = obterInformacoes();

            expect(informacoes.nome).toBe('Biblioteca Codeverse');
        });

        it('deve retornar todas as informações corretas da biblioteca', () => {
            expect(obterInformacoes()).toEqual({
                nome: 'Biblioteca Codeverse',
                totalLivros: 5,
                cidade: 'London',
                provincia: 'ON',
            });
        });
    });

    describe('Taxa de atraso', () => {
        it('deve cobrar R$ 1,50 por dia de atraso', () => {
            expect(calcularTaxaAtraso(5)).toBeCloseTo(7.5);
        });
    });
});

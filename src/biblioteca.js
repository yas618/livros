const TAXA_DIARIA = 0.1 * 15; 

let proximoId = 6;

const livros = [
    {
        id: 1,
        titulo: 'É Assim que Acaba',
        autor: 'Colleen Hoover',
        quantidade: 3,
        disponivel: true,
    },
    {
        id: 2,
        titulo: 'Percy Jackson e o Ladrão de Raios',
        autor: 'Rick Riordan',
        quantidade: 2,
        disponivel: true,
    },
    {
        id: 3,
        titulo: 'One Piece, Vol. 1',
        autor: 'Eiichiro Oda',
        quantidade: 4,
        disponivel: false,
    },
    {
        id: 4,
        titulo: 'A Culpa é das Estrelas',
        autor: 'John Green',
        quantidade: 2,
        disponivel: true,
    },
    {
        id: 5,
        titulo: 'Harry Potter e a Pedra Filosofal',
        autor: 'J.K. Rowling',
        quantidade: 1,
        disponivel: false,
    },
];

export function cadastrarLivro({ titulo, autor, quantidade = 1, disponivel = true }) {
    const novoLivro = {
        id: proximoId++,
        titulo,
        autor,
        quantidade,
        disponivel,
    };

    livros.push(novoLivro);

    return novoLivro;
}

export function livroExiste(titulo) {
    return livros.some((livro) => livro.titulo === titulo);
}

export function livroDisponivel(titulo) {
    const livro = livros.find((livro) => livro.titulo === titulo);

    return livro?.disponivel ?? false;
}

export function listarLivros() {
    return livros.slice();
}

export function contarLivros() {
    return livros.length;
}

export function obterInformacoes() {
    return {
        nome: 'Biblioteca Codeverse',
        totalLivros: contarLivros(),
        cidade: 'London',
        provincia: 'ON',
    };
}

export function calcularTaxaAtraso(diasAtraso) {
    return diasAtraso * TAXA_DIARIA;
}

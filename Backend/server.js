import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());


app.use((req, res, next) => {
    if (req.method === 'POST' || req.method === 'PUT') {
        console.log('body recebido:', req.body);
    }
    next();
});

const STATUS_VALIDOS = ['disponivel', 'emprestado', 'manutencao'];


let produtos = [
    {
        id: 1,
        nome: 'Alienware M16',
        tipo: 'Notebook',
        status: 'disponivel',
        descricao: 'Notebook gamer de alto desempenho'
    },
    {
        id: 2,
        nome: 'Chromebook 14',
        tipo: 'Notebook',
        status: 'disponivel',
        descricao: 'Notebook leve para estudos'
    },
    {
        id: 3,
        nome: 'Epson PowerLite W39',
        tipo: 'Projetor',
        status: 'emprestado',
        descricao: 'Projetor para apresentações'
    },
    {
        id: 4,
        nome: 'Logitech G203',
        tipo: 'Mouse',
        status: 'disponivel',
        descricao: 'Mouse gamer RGB'
    },
    {
        id: 5,
        nome: 'Samsung Odyssey',
        tipo: 'Monitor',
        status: 'manutencao',
        descricao: 'Monitor gamer ultrawide'
    },
    {
        id: 6,
        nome: 'HP LaserJet',
        tipo: 'Impressora',
        status: 'disponivel',
        descricao: 'Impressora laser'
    },
    {
        id: 7,
        nome: 'Dell Inspiron',
        tipo: 'Notebook',
        status: 'emprestado',
        descricao: 'Notebook empresarial'
    },
    {
        id: 8,
        nome: 'TP-Link Archer',
        tipo: 'Roteador',
        status: 'disponivel',
        descricao: 'Roteador dual band'
    },
    {
        id: 9,
        nome: 'Acer Nitro',
        tipo: 'Notebook',
        status: 'disponivel',
        descricao: 'Notebook gamer intermediário'
    },
    {
        id: 10,
        nome: 'BenQ MX550',
        tipo: 'Projetor',
        status: 'manutencao',
        descricao: 'Projetor para salas de aula'
    }
];


app.get('/produtos', (req, res) => {

    const { status, tipo, nome } = req.query;

    let resultado = produtos;

    if (status) {
        resultado = resultado.filter(
            p => p.status.toLowerCase() === status.toLowerCase()
        );
    }

    if (tipo) {
        resultado = resultado.filter(
            p => p.tipo.toLowerCase() === tipo.toLowerCase()
        );
    }

    if (nome) {
        resultado = resultado.filter(
            p => p.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }

    res.json(resultado);
});


app.get('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado.' });
    }

    res.json(produto);
});


app.post('/produtos', (req, res) => {
    const body = req.body || {};
    const { nome, tipo, status = 'disponivel', descricao = '' } = body;

    if (!nome || !nome.trim()) {
        return res.status(400).json({ erro: "O campo 'nome' é obrigatório." });
    }
    if (!tipo || !tipo.trim()) {
        return res.status(400).json({ erro: "O campo 'tipo' é obrigatório." });
    }
    if (!STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({
            erro: `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}.`
        });
    }

    const id = Math.max(0, ...produtos.map(p => p.id)) + 1;
    const novoProduto = {
        id,
        nome: nome.trim(),
        tipo: tipo.trim(),
        status,
        descricao: descricao.trim()
    };

    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});


app.put('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Produto não encontrado.' });
    }

    const { nome, tipo, status, descricao } = req.body || {};

    if (nome !== undefined && !nome.trim()) {
        return res.status(400).json({ erro: "O campo 'nome' não pode ser vazio." });
    }
    if (tipo !== undefined && !tipo.trim()) {
        return res.status(400).json({ erro: "O campo 'tipo' não pode ser vazio." });
    }
    if (status !== undefined && !STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({
            erro: `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}.`
        });
    }

    const atual = produtos[index];
    const atualizado = {
        ...atual,
        nome:     nome     !== undefined ? nome.trim()     : atual.nome,
        tipo:     tipo     !== undefined ? tipo.trim()     : atual.tipo,
        status:   status   !== undefined ? status          : atual.status,
        descricao: descricao !== undefined ? descricao.trim() : atual.descricao
    };

    produtos[index] = atualizado;
    res.json(atualizado);
});


app.delete('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Produto não encontrado.' });
    }

    produtos.splice(index, 1);
    res.status(204).send();
});

const port = 3000;

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
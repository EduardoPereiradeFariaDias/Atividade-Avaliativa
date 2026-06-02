const tbody = document.querySelector('#data');
const API   = 'http://localhost:3000';

let modoEdicao = false;
let idEditando = null;



function mostrarFeedback(msg, tipo = 'sucesso') {
    const el = document.getElementById('feedback');
    el.textContent = msg;
    el.className = tipo;
    el.style.display = 'block';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => { el.className = ''; el.style.display = 'none'; }, 4000);
}

function badgeStatus(status) {
    const labels = {
        disponivel: 'Disponível',
        emprestado: 'Emprestado',
        manutencao: 'Em Manutenção'
    };
    return `<span class="badge badge-${status}">${labels[status] ?? status}</span>`;
}



const getProducts = async () => {
    let url = API + '/produtos?';

    const tipo   = document.querySelector('#tipo').value;
    const status = document.querySelector('#status').value;
    const nome   = document.querySelector('#nome').value;

    if (tipo   !== '') url += 'tipo='   + encodeURIComponent(tipo)   + '&';
    if (status !== '') url += 'status=' + encodeURIComponent(status) + '&';
    if (nome   !== '') url += 'nome='   + encodeURIComponent(nome)   + '&';

    try {
        const response = await fetch(url);
        const products = await response.json();

        tbody.innerHTML = '';

        if (products.length === 0) {
            document.getElementById('sem-resultados').style.display = 'block';
            return;
        }
        document.getElementById('sem-resultados').style.display = 'none';

        for (const p of products) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${p.id}</td>
                <td>${p.nome}</td>
                <td>${p.tipo}</td>
                <td>${badgeStatus(p.status)}</td>
                <td>${p.descricao}</td>
                <td>
                    <button class="btn-editar" onclick="iniciarEdicao(${p.id})">✏️ Editar</button>
                    <button class="btn-excluir" onclick="excluir(${p.id}, '${p.nome.replace(/'/g, "\\'")}')">🗑️ Excluir</button>
                </td>
            `;
            tbody.appendChild(tr);
        }
    } catch (e) {
        mostrarFeedback('Erro ao comunicar com o servidor.', 'erro');
    }
};



const salvar = async () => {
    const nome      = document.getElementById('inp-nome').value.trim();
    const tipo      = document.getElementById('inp-tipo').value.trim();
    const status    = document.getElementById('inp-status').value;
    const descricao = document.getElementById('inp-descricao').value.trim();

    if (!nome) { mostrarFeedback("O campo 'Nome' é obrigatório.", 'erro'); return; }
    if (!tipo) { mostrarFeedback("O campo 'Tipo' é obrigatório.", 'erro'); return; }

    const corpo = { nome, tipo, status, descricao };

    try {
        let res;
        if (modoEdicao) {
            res = await fetch(`${API}/produtos/${idEditando}`, {
                method:  'PUT',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify(corpo)
            });
        } else {
            res = await fetch(`${API}/produtos`, {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify(corpo)
            });
        }

        const dados = await res.json();

        if (!res.ok) {
            mostrarFeedback(dados.erro || 'Erro ao salvar produto.', 'erro');
            return;
        }

        mostrarFeedback(
            modoEdicao
                ? `Produto "${dados.nome}" atualizado com sucesso!`
                : `Produto "${dados.nome}" cadastrado com sucesso!`
        );

        cancelarEdicao();
        getProducts();

    } catch (e) {
        mostrarFeedback('Erro ao comunicar com o servidor.', 'erro');
    }
};



const iniciarEdicao = async (id) => {
    try {
        const res = await fetch(`${API}/produtos/${id}`);
        if (!res.ok) { mostrarFeedback('Produto não encontrado.', 'erro'); return; }

        const p = await res.json();

        document.getElementById('inp-nome').value      = p.nome;
        document.getElementById('inp-tipo').value      = p.tipo;
        document.getElementById('inp-status').value    = p.status;
        document.getElementById('inp-descricao').value = p.descricao;

        document.getElementById('form-titulo').textContent = '✏️ Editando produto #' + id;
        document.getElementById('btn-cancelar').style.display = 'inline-block';
        document.getElementById('btn-salvar').textContent = '💾 Atualizar';

        modoEdicao = true;
        idEditando = id;

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (e) {
        mostrarFeedback('Erro ao buscar produto.', 'erro');
    }
};

const cancelarEdicao = () => {
    document.getElementById('inp-nome').value      = '';
    document.getElementById('inp-tipo').value      = '';
    document.getElementById('inp-status').value    = 'disponivel';
    document.getElementById('inp-descricao').value = '';
    document.getElementById('form-titulo').textContent = '➕ Cadastrar produto';
    document.getElementById('btn-cancelar').style.display = 'none';
    document.getElementById('btn-salvar').textContent = '💾 Salvar';
    modoEdicao = false;
    idEditando = null;
};



const excluir = async (id, nome) => {
    if (!confirm(`Deseja realmente excluir o produto "${nome}"?`)) return;

    try {
        const res = await fetch(`${API}/produtos/${id}`, { method: 'DELETE' });

        if (res.status === 404) {
            mostrarFeedback('Produto não encontrado.', 'erro');
            return;
        }

        mostrarFeedback(`Produto "${nome}" excluído com sucesso!`);
        getProducts();

    } catch (e) {
        mostrarFeedback('Erro ao comunicar com o servidor.', 'erro');
    }
};


getProducts();

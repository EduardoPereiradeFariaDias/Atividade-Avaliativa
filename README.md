# CRUD de Produtos — DSW 2026/1 · UNEMAT

Evolução do projeto construído em aula no dia 11/05/2026.  
Implementação completa do CRUD de produtos com **Bun + Express** no backend e **HTML/CSS/JavaScript puro** no frontend.

---

## Integrante

- Nome do Aluno: Eduardo Pereira de Faria Dias


---

## Como rodar

### Backend

```bash
cd Backend
bun install
bun run dev
```

O servidor ficará disponível em `http://localhost:3000`.

### Frontend

Abra o arquivo `Front end/index.html` diretamente no navegador.

---

## Rotas implementadas

| Método   | Rota            | Descrição |
|----------|-----------------|-----------|
| `GET`    | `/produtos`     | Lista produtos. Filtros via query: `nome`, `tipo`, `status` |
| `GET`    | `/produtos/:id` | Retorna um produto pelo ID. Retorna `404` se não existir |
| `POST`   | `/produtos`     | Cria novo produto. ID gerado automaticamente. Retorna `201` |
| `PUT`    | `/produtos/:id` | Atualiza produto existente. Retorna `404` se não existir |
| `DELETE` | `/produtos/:id` | Remove produto. Retorna `204` ou `404` |

### Validações

- `nome` e `tipo` são obrigatórios → retorna `400` se ausentes
- `status` aceita apenas: `disponivel`, `emprestado`, `manutencao`
- O `id` nunca é informado pelo cliente — sempre gerado pelo servidor

---

## Estrutura

```
.
├── Backend/
│   ├── server.js
│   └── package.json
├── Front end/
│   ├── index.html
│   ├── main.js
│   └── main.css
└── README.md
```

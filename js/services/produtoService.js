// Listar produtos cadastrados
async function listarProdutos() {
    const response = await api.get('/produtos');

    return response.data;
}

// Cadastrar um novo produto
async function cadastrarProduto(dados) {
    const response = await api.post('/produtos', dados);

    return response.data;
}
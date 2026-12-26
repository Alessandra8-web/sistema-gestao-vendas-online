// Listar clientes cadastrados
async function listarClientes() {
    const response = await api.get('/clientes');

    return response.data;
}

// Cadastrar um novo cliente
async function cadastrarCliente(dados) {
    const response = await api.post('/clientes', dados);

    return response.data;
}
// Listar pedidos cadastrados
async function listarPedidos(inicio, fim) {
    const response = await api.get('/pedidos', {
        params: { inicio, fim }
    });

    return response.data;
}

// Cadastrar um novo pedido
async function cadastrarPedido(dados) {
    const response = await api.post('/pedidos', dados);

    return response.data;
}

// Confirmar o pagamento de um pedido
async function confirmarPagamentoPedido(id) {
    const response = await api.put(`/pedidos/${id}/pagamento`);

    return response.data;
}
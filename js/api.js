const http = axios.create({
    baseURL: 'http://localhost:3000'
});

window.api = {
    fazerLogin(credenciais) {
        return http.post('/login', credenciais).then((resposta) => resposta.data);
    },

    cadastrarUsuario(usuario) {
        return http.post('/usuarios', usuario).then((resposta) => resposta.data);
    },

    cadastrarCliente(cliente) {
        return http.post('/clientes', cliente);
    },

    listarClientes() {
        return http.get('/clientes').then((resposta) => resposta.data);
    },

    cadastrarProduto(produto) {
        return http.post('/produtos', produto);
    },

    listarProdutos() {
        return http.get('/produtos').then((resposta) => resposta.data);
    },

    cadastrarPedido(pedido) {
        return http.post('/pedidos', pedido);
    },

    listarPedidos() {
        return http.get('/pedidos').then((resposta) => resposta.data);
    },

    buscarRelatorioVendas() {
        return http.get('/relatorios/vendas').then((resposta) => resposta.data);
    },

    buscarRelatorioPorPeriodo(inicio, fim) {
        return http.get('/relatorios/vendas/periodo', {
            params: { inicio, fim }
        }).then((resposta) => resposta.data);
    },

    confirmarPagamento(id) {
        return http.put(`/pedidos/${id}/pagamento`);
    }
};

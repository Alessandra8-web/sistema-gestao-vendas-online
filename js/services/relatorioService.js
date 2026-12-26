// Consultar o relatório geral de vendas
async function consultarRelatorioVendas() {
    const response = await api.get('/relatorios/vendas');
    return response.data;
}

// Consultar vendas por período
async function consultarRelatorioPeriodo(inicio, fim) {
    const response = await api.get('/relatorios/vendas/periodo', {
        params: { inicio, fim }
    });
    return response.data;
}
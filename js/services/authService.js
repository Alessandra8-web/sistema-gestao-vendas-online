const authService = {
    async login(email, senha) {
        const resposta = await api.post('/login', {
            email,
            senha
        });

        return resposta.data;
    }
};
// Verificar se existe uma sessão de login
function verificarAutenticacao() {
    const token = sessionStorage.getItem('token');

    if (!token) {
        window.location.replace('index.html');
    }
}

// Encerrar a sessão do usuário
function logout() {
    sessionStorage.removeItem('token');

    window.location.replace('index.html');
}

// Executar a verificação ao carregar a página
verificarAutenticacao();
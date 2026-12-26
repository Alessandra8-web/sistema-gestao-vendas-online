const formLogin = document.getElementById('formLogin');
const btnLogin = document.getElementById('btnLogin');
const mensagemLogin = document.getElementById('mensagemLogin');

formLogin.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    mensagemLogin.textContent = '';

    // Estado Idle: validação dos campos
    if (!email || !senha) {
        mensagemLogin.textContent = 'Preencha todos os campos.';
        return;
    }

    // Estado Loading
    btnLogin.disabled = true;
    btnLogin.textContent = 'Entrando...';

    try {
        const resposta = await authService.login(email, senha);

        // Estado Success
        sessionStorage.setItem('token', resposta.token);

        mensagemLogin.style.color = 'green';
        mensagemLogin.textContent = 'Login realizado com sucesso!';

        window.location.href = 'dashboard.html';

    } catch (erro) {

        // Estado Error
        mensagemLogin.style.color = 'red';
        mensagemLogin.textContent =
            erro.response?.data?.mensagem ||
            'Não foi possível realizar o login.';

    } finally {

        // Restaurar o botão
        btnLogin.disabled = false;
        btnLogin.textContent = 'Entrar';
    }
});
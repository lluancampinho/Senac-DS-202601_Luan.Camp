document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Impede o envio padrão do formulário (recarregamento)
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simulação de lógica de autenticação
    if (email === "admin@exemplo.com" && password === "123456") {
        alert("Login realizado com sucesso! Redirecionando...");
        // Aqui você poderia usar: window.location.href = "dashboard.html";
    } else {
        alert("Usuário ou senha inválidos. Tente novamente.");
    }
});
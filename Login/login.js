function login() {
    const username = document.getElementById("username").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = "";

    if (!username || !senha) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, senha })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Login inválido");
        }
        return res.json();
    })
    .then(data => {
        // salva sessão
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("username", data.username);

        // redireciona
        window.location.href = "../dashboard/dashboard.html";
    })
    .catch(err => {
        mensagem.textContent = "Usuário ou senha inválidos!";
    });
}
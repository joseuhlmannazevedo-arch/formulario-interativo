const feedback = document.getElementById("feedback");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const erroNome = document.getElementById("erro-nome");
    const erroEmail = document.getElementById("erro-email");
    const erroMensagem = document.getElementById("erro-mensagem");

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";
    feedback.classList.add("oculto");

    let valido = true;

    if (nome === "") {
        erroNome.textContent = "Por favor, digite seu nome.";
        valido = false;
    }

    if (email === "" || !email.includes("@")) {
        erroEmail.textContent = "Digite um e-mail válido.";
        valido = false;
    }

    if (mensagem.length < 5) {
        erroMensagem.textContent = "A mensagem deve ter pelo menos 5 caracteres.";
        valido = false;
    }

    if (valido) {
        feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
        feedback.classList.remove("oculto");
        formulario.reset();
    }
});

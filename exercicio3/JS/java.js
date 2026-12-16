const formulario = document.getElementById("formulario");

formulario.onsubmit = function (event) {
  event.preventDefault();

  // Pega os valores digitados
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const idade = document.getElementById("idade").value;
  const senha = document.getElementById("senha").value;

  // Limpa as mensagens antigas
  document.getElementById("erroNome").textContent = "";
  document.getElementById("erroEmail").textContent = "";
  document.getElementById("erroIdade").textContent = "";
  document.getElementById("erroSenha").textContent = "";
  document.getElementById("sucesso").textContent = "";

  let tudoCerto = true;

  if (nome.length < 3) {
    document.getElementById("erroNome").textContent = "O nome precisa ter pelo menos 3 letras.";
    tudoCerto = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("erroEmail").textContent = "O e-mail precisa ter @ e . (ex: nome@email.com).";
    tudoCerto = false;
  }

  if (idade < 16) {
    document.getElementById("erroIdade").textContent = "A idade precisa ser 16 ou mais.";
    tudoCerto = false;
  }

  if (senha.length < 6) {
    document.getElementById("erroSenha").textContent = "A senha precisa ter pelo menos 6 caracteres.";
    tudoCerto = false;
  }

  if (tudoCerto) {
    document.getElementById("sucesso").textContent = "Cadastro realizado, " + nome + "!";
    formulario.reset();
  }
};
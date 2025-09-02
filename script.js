<footer>
  <small>&copy; <span id="ano"></span> Seu Nome. Todos os direitos reservados.</small>
</footer>
const anoSpan = document.getElementById("ano");

const anoAtual = new Date().getFullYear();

anoSpan.textContent = anoAtual;

const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const nome = form.nome.value;
  const email = form.email.value;
  const mensagem = form.mensagem.value;

  if (nome && email && mensagem) {
    alert("Obrigado pelo contato, " + nome + "! Responderemos em breve.");
    form.reset();
  } else {
    alert("Por favor, preencha todos os campos.");
  }
});




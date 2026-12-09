// Abre e fecha o menu em celulares.
const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.textContent = aberto ? '✕' : '☰';
  });
}

// Formulário de contato: substitua pelo e-mail verdadeiro do grupo.
const formulario = document.querySelector('#form-contato');
if (formulario) {
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const emailDoGrupo = 'adicione-seu-email@exemplo.com';
    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const assunto = document.querySelector('#assunto').value;
    const mensagem = document.querySelector('#mensagem').value;
    const corpo = `Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`;
    window.location.href = `mailto:${emailDoGrupo}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  });
}

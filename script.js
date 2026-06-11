// MENU MOBILE (HAMBÚRGUER)
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar o menu ao clicar em algum link interno (Mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Coleta dos dados digitados
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const destino = document.getElementById('destino').options[document.getElementById('destino').selectedIndex].text;

    // Simula resposta de sucesso
    formFeedback.innerHTML = `Obrigado, <strong>${name}</strong>! Recebemos seu interesse pelo roteiro da <em>${destino}</em>. Enviamos um e-mail para <strong>${email}</strong> com os próximos passos.`;
    formFeedback.classList.remove('hidden');

    // Limpa o formulário
    contactForm.reset();
});
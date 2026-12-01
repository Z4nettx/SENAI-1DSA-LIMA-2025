const input = document.getElementById('nome');
const button = document.getElementById('loginbutton');
const form = document.querySelector('.login-form');

function validateInput({ target }) {
    if (target.value.length > 2) {
        button.removeAttribute('disabled');
    } else {
        button.setAttribute('disabled', '');
    }
}
function handleSubmit (event) {
    event.preventDefault(); // Bloquear o comportamento padrão de recarregar a página ao enviar o form

    localStorage.setItem('player', input.value); // Armazena o nome do player no localStorage do google
    window.location = '/partida/index.html'; // Leva o player direto pra 
}
input.addEventListener('input', validateInput);
form.addEventListener('submit', handleSubmit); // quando o submit for pressionado, executa handleSubmit
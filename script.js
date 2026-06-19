
// Menu Mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if(toggle){
    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Validação simples do formulário
const form = document.querySelector('form');

if(form){
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = form.querySelectorAll('input, textarea');
        let valid = true;

        inputs.forEach(input => {
            if(input.value.trim() === ''){
                input.classList.add('error');
                valid = false;
            }else{
                input.classList.remove('error');
            }
        });

        if(valid){
            alert('Mensagem enviada com sucesso!');
            form.reset();
        }
    });
}

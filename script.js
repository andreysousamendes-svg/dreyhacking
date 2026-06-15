
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const feedback = document.getElementById('feedback');

    form.addEventListener('submit', (event) => {
        // Impede a página de recarregar
        event.preventDefault();

        // Pega os valores digitados pelo usuário
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;

        // Validação simples (HTML já obriga, mas JS confirma)
        if (nome && email) {
            // Exibe mensagem de sucesso
            feedback.textContent = `Obrigado pelo contato, ${nome}! Sua mensagem foi simulada com sucesso.`;
            feedback.className = 'success'; // Aplica classe verde do CSS
            
            // Limpa o formulário
            form.reset();

            // Esconde a mensagem após 5 segundos
            setTimeout(() => {
                feedback.className = 'hidden';
            }, 5000);
        }
    });
});

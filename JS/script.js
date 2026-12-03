
// Mensagem de boas-vindas no console
console.log("Site de Ergonomia carregado com sucesso!");

// Efeito de destaque no menu
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function() {
        console.log("Página selecionada: " + this.textContent);
    });
});


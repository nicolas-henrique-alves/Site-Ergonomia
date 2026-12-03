// Menu responsivo
const menuToggle = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu-principal");
const menuLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    if (!menuToggle || !menu) return;
    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    menuLinks.forEach(link => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
        if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });
}

// Atualiza automaticamente o ano do rodapé
const yearElement = document.querySelector("#current-year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Anima as seções quando entram na área visível
const sections = document.querySelectorAll("main section");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });
} else {
    sections.forEach(section => section.classList.add("visible"));
}

// Botão para voltar ao topo
const backToTop = document.createElement("button");
backToTop.type = "button";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Voltar ao topo");
backToTop.innerHTML = "↑";
document.body.appendChild(backToTop);

function updateBackToTop() {
    backToTop.classList.toggle("show", window.scrollY > 450);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });
});


// Questionário de autoavaliação ergonômica
const selfCheckForm = document.querySelector("#self-check-form");
const selfCheckQuestions = document.querySelector("#self-check-questions");
const selfCheckResult = document.querySelector("#self-check-result");

if (selfCheckForm && selfCheckQuestions && selfCheckResult) {
    const frequencyOptions = [
        { value: 3, label: "Sempre" },
        { value: 2, label: "Frequentemente" },
        { value: 1, label: "Às vezes" },
        { value: 0, label: "Nunca" }
    ];

    const selfCheckItems = [
        "Ao estudar ou trabalhar sentado, procuro manter as costas apoiadas e os ombros relaxados.",
        "Ajusto a cadeira e a mesa para que meus braços e pernas fiquem em uma posição confortável.",
        "Posiciono a tela à minha frente, numa altura e distância que não me obriguem a inclinar o pescoço.",
        "Mantenho os pés apoiados e evito permanecer em posições desconfortáveis.",
        "Procuro variar minha postura e não ficar muito tempo seguido na mesma posição.",
        "Faço pausas ao longo da rotina, conforme as necessidades da atividade.",
        "Organizo teclado, mouse e objetos de uso frequente para evitar alcances e movimentos desnecessários.",
        "Cuido também da iluminação, do ruído e da organização do ambiente para facilitar a concentração."
    ];

    selfCheckQuestions.innerHTML = selfCheckItems.map((question, index) => `
        <fieldset class="self-check-question">
            <legend>${index + 1}. ${question}</legend>
            <div class="self-check-options">
                ${frequencyOptions.map(option => `
                    <label class="self-check-option">
                        <input type="radio" name="self-check-${index}" value="${option.value}" required>
                        <span>${option.label}</span>
                    </label>
                `).join("")}
            </div>
        </fieldset>
    `).join("");

    selfCheckForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!selfCheckForm.reportValidity()) return;

        const answers = selfCheckItems.map((_, index) => {
            return Number(selfCheckForm.querySelector(`input[name="self-check-${index}"]:checked`).value);
        });
        const score = answers.reduce((total, value) => total + value, 0);
        let title;
        let description;
        let recommendations;
        let level;
        let levelClass;

        if (score >= 19) {
            level = "Boa atenção aos hábitos ergonômicos";
            levelClass = "level-good";
            title = "Seus hábitos demonstram boa atenção à ergonomia.";
            description = "Você relata adotar várias práticas positivas na rotina. Continue observando seu conforto e ajustando o ambiente sempre que necessário.";
            recommendations = [
                "Mantenha a alternância de posições e as pausas adequadas à atividade.",
                "Revise os ajustes do espaço quando mudar de tarefa ou equipamento."
            ];
        } else if (score >= 12) {
            level = "Hábitos em desenvolvimento";
            levelClass = "level-mid";
            title = "Você já tem alguns bons hábitos, mas há pontos a melhorar.";
            description = "Algumas práticas ergonômicas aparecem na sua rotina, mas outras podem receber mais atenção. Escolha uma mudança possível para começar.";
            recommendations = [
                "Observe em quais situações você costuma ficar numa posição desconfortável.",
                "Reorganize o que usa com frequência e planeje pausas ao longo das atividades.",
                "Confira se cadeira, mesa e tela estão ajustadas às suas necessidades."
            ];
        } else {
            level = "Atenção: vale rever alguns hábitos";
            levelClass = "level-low";
            title = "Sua rotina merece mais atenção à ergonomia.";
            description = "Suas respostas indicam que várias práticas de cuidado ainda não fazem parte da rotina. Faça ajustes gradualmente e procure orientação no ambiente de estudo ou trabalho quando necessário.";
            recommendations = [
                "Comece ajustando o espaço para uma posição confortável, sem forçar o corpo.",
                "Evite permanecer por longos períodos na mesma posição; alterne atividades e faça pausas.",
                "Peça apoio para avaliar o mobiliário, os equipamentos e a organização do ambiente."
            ];
        }

        const percentage = Math.round((score / 24) * 100);
        selfCheckResult.className = `self-check-result ${levelClass}`;
        selfCheckResult.innerHTML = `
            <h3>${title}</h3>
            <span class="self-check-level">${level}</span>
            <span class="self-check-score">Pontuação: ${score} de 24 (${percentage}%)</span>
            <div class="self-check-progress" role="progressbar" aria-label="Pontuação da autoavaliação" aria-valuemin="0" aria-valuemax="24" aria-valuenow="${score}">
                <div class="self-check-progress-fill" style="width: ${percentage}%"></div>
            </div>
            <div class="self-check-scale"><span>0 — Precisa de atenção</span><span>24 — Mais práticas positivas</span></div>
            <p>${description}</p>
            <ul>${recommendations.map(item => `<li>${item}</li>`).join("")}</ul>
            <p>Esta é uma autoavaliação educativa, não uma avaliação clínica ou diagnóstico. O resultado depende das suas respostas e não substitui uma análise individual do ambiente.</p>
            <button class="self-check-reset" type="button" id="self-check-reset">Refazer questionário</button>
        `;
        selfCheckResult.hidden = false;
        selfCheckResult.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });

        document.querySelector("#self-check-reset").addEventListener("click", () => {
            selfCheckForm.reset();
            selfCheckResult.hidden = true;
            selfCheckResult.innerHTML = "";
            selfCheckResult.className = "self-check-result";
            selfCheckForm.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        });
    });
}

//lista de preguntas y respuestas 
const preguntas = [
    {
        id: "question2",
        texto: "Cual fue la primera mienbro de BABYMOSTER en estar en hiatus?",
        respuestas: [
            { id: "option1", texto: "Ahyeon" },
            { id: "option2", texto: "Asa" },
            { id: "option3", texto: "Rami" }
        ],
        correcta: "option3"
    }
];

function verificarRespuesta(questionName, resultId) {
    const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
    const resultado = document.getElementById(resultId);
    const respuestasCorrectas = {
        songs: "option1",
        hiatus: "option3"
    };

    if (!selectedOption) {
        resultado.textContent = "Por favor, selecciona una opción.";
        resultado.style.color = "var(--muted)";
        return;
    }

    if (selectedOption.value === respuestasCorrectas[questionName]) {
        resultado.textContent = "¡Correcto!";
        resultado.style.color = "#71dfb3";
    } else {
        resultado.textContent = "Incorrecto. Inténtalo de nuevo.";
        resultado.style.color = "#ff87b5";
    }
}


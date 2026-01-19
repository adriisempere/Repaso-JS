// Navegación suave
document.addEventListener('DOMContentLoaded', function() {
    // Configurar navegación
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.content-section');
    
    // Navegación suave al hacer clic
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Actualizar clase activa
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Scroll suave
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Actualizar navegación activa al hacer scroll
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });
});

// Sistema de Test Interactivo
const questions = [
    {
        question: "¿Qué es la Programación Orientada a Objetos (POO)?",
        answers: [
            "Un modelo de programación que unifica datos y funciones en objetos",
            "Un lenguaje de programación específico",
            "Una herramienta de desarrollo",
            "Un sistema operativo"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la idea central de la POO?",
        answers: [
            "Unificar datos y funciones en un mismo elemento llamado objeto",
            "Separar datos de funciones",
            "Usar solo funciones",
            "Usar solo variables"
        ],
        correct: 0
    },
    {
        question: "¿Qué son las propiedades de un objeto?",
        answers: [
            "Los datos o atributos que caracterizan al objeto",
            "Las funciones del objeto",
            "Los métodos del objeto",
            "Las clases del objeto"
        ],
        correct: 0
    },
    {
        question: "¿Qué son los métodos de un objeto?",
        answers: [
            "Las acciones o funciones que puede realizar el objeto",
            "Las propiedades del objeto",
            "Los valores del objeto",
            "Las clases del objeto"
        ],
        correct: 0
    },
    {
        question: "¿Qué característica de la POO permite reducir la complejidad del código?",
        answers: [
            "Abstracción",
            "Encapsulamiento",
            "Herencia",
            "Polimorfismo"
        ],
        correct: 0
    },
    {
        question: "¿Qué característica de la POO permite ocultar propiedades y métodos?",
        answers: [
            "Encapsulamiento",
            "Abstracción",
            "Herencia",
            "Polimorfismo"
        ],
        correct: 0
    },
    {
        question: "¿Qué característica permite que una clase herede de otra?",
        answers: [
            "Herencia",
            "Abstracción",
            "Encapsulamiento",
            "Polimorfismo"
        ],
        correct: 0
    },
    {
        question: "¿Qué característica permite que diferentes objetos tengan métodos con el mismo nombre pero diferente implementación?",
        answers: [
            "Polimorfismo",
            "Herencia",
            "Abstracción",
            "Encapsulamiento"
        ],
        correct: 0
    },
    {
        question: "¿JavaScript es un lenguaje basado en clases o prototipos?",
        answers: [
            "Basado en prototipos",
            "Basado en clases",
            "Basado en funciones",
            "Basado en módulos"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la forma correcta de crear un objeto literal en JavaScript?",
        answers: [
            "const obj = { propiedad: valor };",
            "const obj = new Object();",
            "const obj = Object.create();",
            "const obj = class {};"
        ],
        correct: 0
    },
    {
        question: "¿Qué palabra clave se usa para crear una clase en ES6?",
        answers: [
            "class",
            "function",
            "object",
            "prototype"
        ],
        correct: 0
    },
    {
        question: "¿Qué método se llama automáticamente al crear una instancia de una clase?",
        answers: [
            "constructor",
            "init",
            "create",
            "new"
        ],
        correct: 0
    },
    {
        question: "¿Qué palabra clave se usa para heredar de una clase en JavaScript?",
        answers: [
            "extends",
            "inherits",
            "super",
            "prototype"
        ],
        correct: 0
    },
    {
        question: "¿Qué palabra clave se usa para llamar al constructor de la clase padre?",
        answers: [
            "super",
            "extends",
            "parent",
            "this"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la sintaxis correcta para crear una expresión regular literal?",
        answers: [
            "/patron/",
            "RegExp('patron')",
            "new RegExp('patron')",
            "regex('patron')"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador hace que una expresión regular ignore mayúsculas y minúsculas?",
        answers: [
            "i",
            "g",
            "m",
            "s"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador fuerza que la cadena empiece por un carácter específico?",
        answers: [
            "^",
            "$",
            ".",
            "*"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador fuerza que la cadena termine por un carácter específico?",
        answers: [
            "$",
            "^",
            ".",
            "*"
        ],
        correct: 0
    },
    {
        question: "¿Qué símbolo representa un carácter cualquiera en expresiones regulares?",
        answers: [
            ".",
            "*",
            "?",
            "+"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador permite cero o más repeticiones de un elemento?",
        answers: [
            "*",
            "+",
            "?",
            "{0,}"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador permite una o más repeticiones de un elemento?",
        answers: [
            "+",
            "*",
            "?",
            "{1,}"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador permite cero o una repetición de un elemento?",
        answers: [
            "?",
            "*",
            "+",
            "{0,1}"
        ],
        correct: 0
    },
    {
        question: "¿Qué símbolo representa cualquier dígito numérico en expresiones regulares?",
        answers: [
            "\\d",
            "\\D",
            "\\w",
            "\\s"
        ],
        correct: 0
    },
    {
        question: "¿Qué símbolo representa cualquier carácter alfanumérico en expresiones regulares?",
        answers: [
            "\\w",
            "\\W",
            "\\d",
            "\\s"
        ],
        correct: 0
    },
    {
        question: "¿Qué método de expresión regular devuelve true o false según si encuentra el patrón?",
        answers: [
            "test()",
            "exec()",
            "match()",
            "search()"
        ],
        correct: 0
    },
    {
        question: "¿Qué método de expresión regular devuelve un array con información detallada de la coincidencia?",
        answers: [
            "exec()",
            "test()",
            "match()",
            "search()"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador permite caracteres opcionales entre corchetes?",
        answers: [
            "[]",
            "()",
            "{}",
            "||"
        ],
        correct: 0
    },
    {
        question: "¿Qué símbolo en expresiones regulares indica una opción (OR)?",
        answers: [
            "|",
            "&",
            "||",
            "&&"
        ],
        correct: 0
    },
    {
        question: "¿Qué símbolos permiten agrupar expresiones en expresiones regulares?",
        answers: [
            "()",
            "[]",
            "{}",
            "<>"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular valida un teléfono móvil español (9 dígitos empezando por 6, 7 u 8)?",
        answers: [
            "/(6|7|8)([0-9]{8})/",
            "/(6|7|8)([0-9]{9})/",
            "/[6-8][0-9]{8}/",
            "/(6|7|8)\\d{8}/"
        ],
        correct: 0
    },
    {
        question: "En JavaScript, ¿qué es un prototipo?",
        answers: [
            "Un objeto que se utiliza como plantilla para crear nuevos objetos",
            "Una clase",
            "Una función",
            "Un método"
        ],
        correct: 0
    },
    {
        question: "¿Qué método permite crear un objeto con un prototipo específico?",
        answers: [
            "Object.create()",
            "Object.new()",
            "Object.prototype()",
            "Object.inherit()"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la forma correcta de agregar un método al prototipo de una función constructora?",
        answers: [
            "Funcion.prototype.metodo = function() {};",
            "Funcion.metodo = function() {};",
            "Funcion.prototype = function() {};",
            "Funcion.metodo.prototype = function() {};"
        ],
        correct: 0
    },
    {
        question: "¿Qué palabra clave se refiere al objeto actual en JavaScript?",
        answers: [
            "this",
            "self",
            "current",
            "object"
        ],
        correct: 0
    },
    {
        question: "¿Qué es la abstracción en POO?",
        answers: [
            "Aislar los componentes esenciales de los no esenciales",
            "Ocultar propiedades y métodos",
            "Heredar de otra clase",
            "Tener métodos con el mismo nombre"
        ],
        correct: 0
    },
    {
        question: "¿Qué es el encapsulamiento en POO?",
        answers: [
            "Ocultar propiedades y métodos, permitiendo acceso solo mediante operaciones definidas",
            "Reducir la complejidad del código",
            "Heredar características de otra clase",
            "Tener métodos con el mismo nombre pero diferente implementación"
        ],
        correct: 0
    },
    {
        question: "¿Qué es la herencia en POO?",
        answers: [
            "Mecanismo por el que una clase hereda características de otra",
            "Ocultar propiedades y métodos",
            "Reducir la complejidad",
            "Tener métodos con el mismo nombre"
        ],
        correct: 0
    },
    {
        question: "¿Qué es el polimorfismo en POO?",
        answers: [
            "Que diferentes objetos tengan métodos con el mismo nombre pero diferente implementación",
            "Heredar de otra clase",
            "Ocultar propiedades",
            "Reducir complejidad"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la sintaxis correcta para crear una clase en ES6?",
        answers: [
            "class NombreClase { constructor() {} }",
            "function NombreClase() {}",
            "var NombreClase = class {};",
            "NombreClase = class {};"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la sintaxis correcta para heredar de una clase en ES6?",
        answers: [
            "class Hijo extends Padre {}",
            "class Hijo inherits Padre {}",
            "class Hijo : Padre {}",
            "class Hijo implements Padre {}"
        ],
        correct: 0
    },
    {
        question: "¿Qué hace el método test() de una expresión regular?",
        answers: [
            "Devuelve true o false según si encuentra el patrón",
            "Devuelve un array con las coincidencias",
            "Reemplaza el patrón encontrado",
            "Divide la cadena según el patrón"
        ],
        correct: 0
    },
    {
        question: "¿Qué hace el método exec() de una expresión regular?",
        answers: [
            "Devuelve un array con información detallada de la coincidencia o null",
            "Devuelve true o false",
            "Reemplaza el patrón",
            "Divide la cadena"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular valida que una cadena contenga solo letras?",
        answers: [
            "/^[a-zA-Z]+$/",
            "/[a-zA-Z]/",
            "/^[a-z]+$/",
            "/[a-z]*/"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular valida un email básico?",
        answers: [
            "/^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$/",
            "/@/",
            "/email/",
            "/^[a-z]+@[a-z]+$/"
        ],
        correct: 0
    },
    {
        question: "¿Qué modificador hace que una expresión regular busque todas las coincidencias (global)?",
        answers: [
            "g",
            "i",
            "m",
            "s"
        ],
        correct: 0
    },
    {
        question: "En una expresión regular, ¿qué significa [^0-9]?",
        answers: [
            "Cualquier carácter que no sea un dígito",
            "Cualquier dígito",
            "Cero o más dígitos",
            "Uno o más dígitos"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular coincide exactamente con 3 dígitos?",
        answers: [
            "/\\d{3}/",
            "/\\d{1,3}/",
            "/\\d*/",
            "/\\d+/"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular coincide con al menos 2 dígitos?",
        answers: [
            "/\\d{2,}/",
            "/\\d{2}/",
            "/\\d*/",
            "/\\d?/"
        ],
        correct: 0
    },
    {
        question: "¿Qué expresión regular coincide con entre 2 y 5 dígitos?",
        answers: [
            "/\\d{2,5}/",
            "/\\d{2}/",
            "/\\d{5}/",
            "/\\d{2-5}/"
        ],
        correct: 0
    },
    {
        question: "En JavaScript, ¿qué es this en el contexto de un objeto?",
        answers: [
            "Una referencia al objeto actual",
            "Una referencia a la clase",
            "Una referencia al prototipo",
            "Una palabra reservada sin significado"
        ],
        correct: 0
    },
    {
        question: "¿Qué método se usa para crear una copia de un objeto en JavaScript?",
        answers: [
            "Object.assign() o spread operator",
            "Object.copy()",
            "Object.clone()",
            "Object.duplicate()"
        ],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let testStarted = false;
let userAnswers = [];

// Elementos del DOM
const startTestBtn = document.getElementById('start-test');
const resetTestBtn = document.getElementById('reset-test');
const testContent = document.getElementById('test-content');
const testResults = document.getElementById('test-results');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const submitAnswerBtn = document.getElementById('submit-answer');
const feedback = document.getElementById('feedback');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const percentage = document.getElementById('percentage');
const reviewAnswersBtn = document.getElementById('review-answers');

// Iniciar test
startTestBtn.addEventListener('click', function() {
    testStarted = true;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    startTestBtn.style.display = 'none';
    resetTestBtn.style.display = 'inline-block';
    testContent.style.display = 'block';
    testResults.style.display = 'none';
    loadQuestion();
});

// Reiniciar test
resetTestBtn.addEventListener('click', function() {
    testStarted = false;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    startTestBtn.style.display = 'inline-block';
    resetTestBtn.style.display = 'none';
    testContent.style.display = 'none';
    testResults.style.display = 'none';
    feedback.classList.remove('show', 'correct', 'incorrect');
});

// Cargar pregunta
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${question.question}`;
    answersContainer.innerHTML = '';
    selectedAnswer = null;
    submitAnswerBtn.disabled = true;
    feedback.classList.remove('show', 'correct', 'incorrect');
    
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = index;
        radio.id = `answer-${index}`;
        
        const label = document.createElement('label');
        label.htmlFor = `answer-${index}`;
        label.textContent = answer;
        
        radio.addEventListener('change', function() {
            selectedAnswer = parseInt(this.value);
            submitAnswerBtn.disabled = false;
            // Remover selección anterior
            document.querySelectorAll('.answer-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            // Marcar como seleccionada
            answerDiv.classList.add('selected');
        });
        
        answerDiv.appendChild(radio);
        answerDiv.appendChild(label);
        answersContainer.appendChild(answerDiv);
    });
    
    updateProgress();
}

// Actualizar progreso
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;
}

// Enviar respuesta
submitAnswerBtn.addEventListener('click', function() {
    if (selectedAnswer === null) return;
    
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;
    
    // Guardar respuesta del usuario
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selected: selectedAnswer,
        correct: question.correct,
        isCorrect: isCorrect
    });
    
    // Mostrar feedback
    const answerOptions = document.querySelectorAll('.answer-option');
    answerOptions.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        }
        if (index === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
        option.querySelector('input').disabled = true;
    });
    
    feedback.classList.add('show');
    if (isCorrect) {
        feedback.classList.add('correct');
        feedback.textContent = '✓ ¡Correcto!';
        score++;
    } else {
        feedback.classList.add('incorrect');
        const correctAnswer = question.answers[question.correct];
        feedback.textContent = `✗ Incorrecto. La respuesta correcta es: ${correctAnswer}`;
    }
    
    submitAnswerBtn.disabled = true;
    
    // Avanzar a la siguiente pregunta después de 2 segundos
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 2000);
});

// Mostrar resultados
function showResults() {
    testContent.style.display = 'none';
    testResults.style.display = 'block';
    finalScore.textContent = score;
    const percent = Math.round((score / questions.length) * 100);
    percentage.textContent = percent;
    
    // Mensaje motivacional
    const resultsDiv = testResults.querySelector('.score-display');
    let message = '';
    if (percent >= 90) {
        message = '🎉 ¡Excelente! Dominas el tema completamente.';
    } else if (percent >= 70) {
        message = '👍 Muy bien. Tienes un buen conocimiento del tema.';
    } else if (percent >= 50) {
        message = '📚 Bien, pero puedes mejorar. Sigue estudiando.';
    } else {
        message = '💪 No te rindas. Repasa el contenido y vuelve a intentarlo.';
    }
    
    const messageP = document.createElement('p');
    messageP.style.marginTop = '1rem';
    messageP.style.fontSize = '1.2rem';
    messageP.textContent = message;
    resultsDiv.appendChild(messageP);
}

// Revisar respuestas
reviewAnswersBtn.addEventListener('click', function() {
    // Verificar si ya existe el contenedor de revisión
    let reviewContainer = document.getElementById('review-container');
    
    if (reviewContainer) {
        // Si ya existe, alternar visibilidad
        reviewContainer.style.display = reviewContainer.style.display === 'none' ? 'block' : 'none';
        return;
    }
    
    // Crear sección con todas las respuestas
    reviewContainer = document.createElement('div');
    reviewContainer.id = 'review-container';
    reviewContainer.className = 'review-container';
    reviewContainer.style.cssText = 'margin-top: 2rem; text-align: left; max-height: 600px; overflow-y: auto; padding: 1rem;';
    
    const reviewTitle = document.createElement('h3');
    reviewTitle.textContent = 'Revisión de Respuestas';
    reviewTitle.style.cssText = 'margin-bottom: 1.5rem; color: var(--primary-color);';
    reviewContainer.appendChild(reviewTitle);
    
    userAnswers.forEach((answer, index) => {
        const question = questions[answer.questionIndex];
        const isCorrect = answer.isCorrect;
        
        const answerDiv = document.createElement('div');
        answerDiv.style.cssText = `margin: 1.5rem 0; padding: 1.5rem; border-radius: 8px; border: 2px solid ${isCorrect ? '#10b981' : '#ef4444'}; background: ${isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'};`;
        
        const questionP = document.createElement('p');
        questionP.style.cssText = 'font-weight: bold; margin-bottom: 0.5rem; font-size: 1.1rem;';
        questionP.textContent = `${index + 1}. ${question.question}`;
        answerDiv.appendChild(questionP);
        
        const userAnswerP = document.createElement('p');
        userAnswerP.style.cssText = `color: ${isCorrect ? '#10b981' : '#ef4444'}; margin: 0.5rem 0; font-weight: 600;`;
        userAnswerP.textContent = `Tu respuesta: ${question.answers[answer.selected]}`;
        answerDiv.appendChild(userAnswerP);
        
        if (!isCorrect) {
            const correctAnswerP = document.createElement('p');
            correctAnswerP.style.cssText = 'color: #10b981; margin: 0.5rem 0; font-weight: 600;';
            correctAnswerP.textContent = `Respuesta correcta: ${question.answers[answer.correct]}`;
            answerDiv.appendChild(correctAnswerP);
        }
        
        reviewContainer.appendChild(answerDiv);
    });
    
    testResults.appendChild(reviewContainer);
});

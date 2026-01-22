// Navegación suave mejorada
document.addEventListener('DOMContentLoaded', function() {
    // Configurar navegación
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.content-section');
    const mainNav = document.getElementById('main-nav');
    let isScrolling = false;

    // Función para actualizar navegación activa
    function updateActiveNav() {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    }

    // Navegación suave al hacer clic
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                isScrolling = true;

                // Actualizar clase activa inmediatamente
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Scroll suave con mejor posicionamiento
                const headerOffset = 80;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Reset scrolling flag after animation
                setTimeout(() => {
                    isScrolling = false;
                }, 1000);
            }
        });
    });

    // Actualizar navegación activa al hacer scroll
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            updateActiveNav();
        }
    });

    // Navegación por teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();

            const activeLink = document.querySelector('nav a.active');
            const allLinks = Array.from(navLinks);
            const currentIndex = allLinks.indexOf(activeLink);

            let nextIndex;
            if (e.key === 'ArrowDown') {
                nextIndex = currentIndex < allLinks.length - 1 ? currentIndex + 1 : 0;
            } else {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : allLinks.length - 1;
            }

            allLinks[nextIndex].click();
        }
    });

    // Toggle navegación móvil
    const navToggle = document.createElement('button');
    navToggle.id = 'nav-toggle';
    navToggle.innerHTML = '☰';
    navToggle.style.cssText = `
        display: none;
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1001;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 8px;
        padding: 10px;
        font-size: 18px;
        cursor: pointer;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
    `;

    navToggle.addEventListener('click', function() {
        mainNav.classList.toggle('nav-open');
    });

    document.body.appendChild(navToggle);

    // Inicializar navegación
    updateActiveNav();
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

// Elementos interactivos adicionales
document.addEventListener('DOMContentLoaded', function() {
    // Agregar botones de copiar a todos los bloques de código
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach((block, index) => {
        const pre = block.parentElement;
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.innerHTML = '📋 Copiar';
        button.title = 'Copiar código al portapapeles';

        button.addEventListener('click', async function() {
            try {
                await navigator.clipboard.writeText(block.textContent);
                const originalText = this.innerHTML;
                this.innerHTML = '✅ Copiado!';
                this.style.background = 'var(--success-color)';

                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                }, 2000);
            } catch (err) {
                console.error('Error al copiar:', err);
                this.innerHTML = '❌ Error';
                this.style.background = 'var(--error-color)';
                setTimeout(() => {
                    this.innerHTML = '📋 Copiar';
                    this.style.background = '';
                }, 2000);
            }
        });

        pre.style.position = 'relative';
        pre.appendChild(button);
    });

    // Agregar efectos hover a las features
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.01)';
        });

        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });

    // Efectos de scroll para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar observer a elementos que queremos animar en scroll
    document.querySelectorAll('.feature, .code-example').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Tooltip simple solo para títulos
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            // Crear tooltip simple
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('title');
            document.body.appendChild(tooltip);

            // Posicionar tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';

            // Remover atributo title temporalmente
            this.setAttribute('data-original-title', this.getAttribute('title'));
            this.removeAttribute('title');
        });

        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }

            // Restaurar title
            if (this.getAttribute('data-original-title')) {
                this.setAttribute('title', this.getAttribute('data-original-title'));
                this.removeAttribute('data-original-title');
            }
        });
    });

    // Efecto de typing para el header
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        const originalText = headerTitle.textContent;
        headerTitle.textContent = '';
        headerTitle.style.borderRight = '2px solid var(--accent-color)';

        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                headerTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                headerTitle.style.borderRight = 'none';
            }
        };

        // Iniciar typing effect después de un delay
        setTimeout(typeWriter, 500);
    }

    // Toggle para mostrar/ocultar secciones (útil para navegación rápida)
    const sectionHeaders = document.querySelectorAll('.content-section h2');
    sectionHeaders.forEach(header => {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'section-toggle';
        toggleBtn.innerHTML = '🔽';
        toggleBtn.title = 'Mostrar/ocultar sección';
        toggleBtn.style.cssText = `
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            font-size: 1.2rem;
            margin-left: auto;
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.3s ease;
            display: none;
        `;

        toggleBtn.addEventListener('mouseenter', function() {
            this.style.background = 'var(--bg-hover)';
            this.style.color = 'var(--text-primary)';
        });

        toggleBtn.addEventListener('mouseleave', function() {
            this.style.background = 'none';
            this.style.color = 'var(--text-muted)';
        });

        toggleBtn.addEventListener('click', function() {
            const section = this.closest('.content-section');
            const content = section.querySelector('.content-block');
            const isHidden = content.style.display === 'none';

            if (isHidden) {
                content.style.display = 'block';
                this.innerHTML = '🔽';
                section.style.opacity = '1';
            } else {
                content.style.display = 'none';
                this.innerHTML = '▶️';
                section.style.opacity = '0.7';
            }
        });

        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.cursor = 'pointer';
        header.appendChild(toggleBtn);

        // Mostrar botón toggle en hover
        header.addEventListener('mouseenter', function() {
            toggleBtn.style.display = 'block';
        });

        header.addEventListener('mouseleave', function() {
            setTimeout(() => {
                if (!toggleBtn.matches(':hover')) {
                    toggleBtn.style.display = 'none';
                }
            }, 100);
        });

        // Click en header también toggle
        header.addEventListener('click', function(e) {
            if (e.target !== toggleBtn) {
                toggleBtn.click();
            }
        });
    });

    // Efecto de partículas sutiles en el fondo
    const createParticles = () => {
        const particlesContainer = document.createElement('div');
        particlesContainer.id = 'particles';
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: ${Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)'};
                border-radius: 50%;
                opacity: ${Math.random() * 0.5 + 0.1};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s linear infinite;
            `;
            particlesContainer.appendChild(particle);
        }

        document.body.appendChild(particlesContainer);
    };

    createParticles();

    // Tema oscuro/claro toggle (opcional)
    const themeToggle = document.createElement('button');
    themeToggle.id = 'theme-toggle';
    themeToggle.innerHTML = '🌙';
    themeToggle.title = 'Cambiar tema';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--bg-card);
        border: 2px solid var(--border-medium);
        color: var(--text-primary);
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 1001;
        box-shadow: var(--shadow-lg);
        transition: all var(--transition-normal);
    `;

    themeToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = 'var(--shadow-xl)';
    });

    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'var(--shadow-lg)';
    });

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            this.innerHTML = '☀️';
            // Aquí irían las variables de tema claro
        } else {
            this.innerHTML = '🌙';
        }
    });

    document.body.appendChild(themeToggle);
});

// Agregar estilos para los elementos interactivos
const style = document.createElement('style');
style.textContent = `
    .copy-button {
        position: absolute;
        top: 10px;
        right: 10px;
        background: var(--bg-surface);
        color: var(--text-muted);
        border: 1px solid var(--border-medium);
        border-radius: 6px;
        padding: 0.5rem 0.75rem;
        font-size: 0.8rem;
        cursor: pointer;
        transition: all 0.3s ease;
        opacity: 0;
        transform: translateY(-5px);
    }

    pre:hover .copy-button {
        opacity: 1;
        transform: translateY(0);
    }

    .copy-button:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
        border-color: var(--border-light);
    }

    .tooltip {
        position: absolute;
        background: var(--bg-card);
        color: var(--text-primary);
        padding: 0.5rem 0.75rem;
        border-radius: 4px;
        font-size: 0.8rem;
        box-shadow: var(--shadow-md);
        border: 1px solid var(--border-medium);
        z-index: 1000;
        pointer-events: none;
        max-width: 200px;
        word-wrap: break-word;
    }

    .section-toggle {
        transition: all 0.3s ease !important;
    }

    @keyframes float {
        0% { transform: translateY(0px) rotate(0deg); }
        33% { transform: translateY(-10px) rotate(120deg); }
        66% { transform: translateY(5px) rotate(240deg); }
        100% { transform: translateY(0px) rotate(360deg); }
    }

    /* Tema claro (opcional) */
    .light-theme {
        --bg-primary: #ffffff;
        --bg-secondary: #f8fafc;
        --bg-surface: #e2e8f0;
        --bg-card: #ffffff;
        --bg-hover: #f1f5f9;
        --text-primary: #1e293b;
        --text-secondary: #334155;
        --text-muted: #64748b;
        --border-light: #cbd5e1;
        --border-medium: #94a3b8;
        --border-dark: #64748b;
    }

    .light-theme nav {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
    }

    .light-theme .content-section {
        background: var(--bg-card);
        border-color: var(--border-light);
    }

    .light-theme .feature {
        background: rgba(59, 130, 246, 0.05);
    }

    .light-theme .code-example {
        background: #f8fafc;
        border-color: var(--border-medium);
    }

    .light-theme .tooltip {
        background: var(--bg-card);
        border-color: var(--border-medium);
    }
`;
document.head.appendChild(style);

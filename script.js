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
        question: "¿Cuál es el objetivo principal de la programación orientada a objetos (POO)?",
        answers: [
            "a) Reducir el uso de memoria",
            "b) Acercar el mundo real a un sistema informático",
            "c) Eliminar el uso de funciones",
            "d) Aumentar la velocidad de ejecución"
        ],
        correct: 1
    },
    {
        question: "¿Qué elementos comparten todos los objetos del mundo real según el texto?",
        answers: [
            "a) Métodos y constructores",
            "b) Propiedades y comportamientos",
            "c) Clases y prototipos",
            "d) Variables y constantes"
        ],
        correct: 1
    },
    {
        question: "¿Cuál de las siguientes NO es una característica fundamental de la POO?",
        answers: [
            "a) Abstracción",
            "b) Encapsulamiento",
            "c) Modularidad",
            "d) Herencia"
        ],
        correct: 2
    },
    {
        question: "¿Qué permite la abstracción en POO?",
        answers: [
            "a) Ocultar el código fuente",
            "b) Aislar los componentes esenciales de los no esenciales",
            "c) Duplicar objetos",
            "d) Crear bucles infinitos"
        ],
        correct: 1
    },
    {
        question: "El encapsulamiento sirve para:",
        answers: [
            "a) Hacer que los objetos se comuniquen entre sí",
            "b) Proteger propiedades y métodos, permitiendo su acceso solo mediante operaciones definidas",
            "c) Eliminar errores de sintaxis",
            "d) Aumentar la complejidad del código"
        ],
        correct: 1
    },
    {
        question: "¿Qué mecanismo permite que una clase herede propiedades y métodos de otra?",
        answers: [
            "a) Polimorfismo",
            "b) Abstracción",
            "c) Herencia",
            "d) Instanciación"
        ],
        correct: 2
    },
    {
        question: "¿Qué característica permite que distintos objetos tengan métodos con el mismo nombre pero comportamientos distintos?",
        answers: [
            "a) Herencia",
            "b) Abstracción",
            "c) Polimorfismo",
            "d) Encapsulamiento"
        ],
        correct: 2
    },
    {
        question: "JavaScript se considera un lenguaje:",
        answers: [
            "a) Basado en clases",
            "b) Basado en prototipos",
            "c) Estructurado puro",
            "d) Funcional exclusivo"
        ],
        correct: 1
    },
    {
        question: "¿Qué usa JavaScript en lugar de clases para crear objetos?",
        answers: [
            "a) Interfaces",
            "b) Plantillas",
            "c) Prototipos",
            "d) Módulos"
        ],
        correct: 2
    },
    {
        question: "¿Cómo se accede a una propiedad de un objeto en JavaScript?",
        answers: [
            "a) Solo con notación de corchetes",
            "b) Solo con notación de punto",
            "c) Con notación de punto o corchetes",
            "d) Usando get()"
        ],
        correct: 2
    },
    {
        question: "¿Cuál de las siguientes expresiones es equivalente a objeto.propiedad?",
        answers: [
            "a) objeto[\"propiedad\"]",
            "b) objeto{propiedad}",
            "c) objeto(propiedad)",
            "d) objeto->propiedad"
        ],
        correct: 0
    },
    {
        question: "El operador instanceof se utiliza para:",
        answers: [
            "a) Crear nuevos objetos",
            "b) Comparar valores numéricos",
            "c) Verificar si un objeto es instancia de un prototipo",
            "d) Eliminar propiedades"
        ],
        correct: 2
    },
    {
        question: "¿Qué representa el objeto genérico Object en JavaScript?",
        answers: [
            "a) Un tipo de dato primitivo",
            "b) Un objeto literal sin estructura previa",
            "c) Una función constructora obligatoria",
            "d) Un error de sintaxis"
        ],
        correct: 1
    },
    {
        question: "¿Qué palabra clave se usa dentro de un método para referirse al propio objeto?",
        answers: [
            "a) self",
            "b) this",
            "c) me",
            "d) current"
        ],
        correct: 1
    },
    {
        question: "¿Por qué es importante usar this en lugar del nombre del objeto dentro de un método?",
        answers: [
            "a) Porque es más corto",
            "b) Porque evita errores si el objeto se reasigna",
            "c) Porque mejora el rendimiento",
            "d) Porque es obligatorio en ES6"
        ],
        correct: 1
    },
    {
        question: "¿Qué operador se usa para eliminar una propiedad de un objeto?",
        answers: [
            "a) remove",
            "b) unset",
            "c) delete",
            "d) clear"
        ],
        correct: 2
    },
    {
        question: "¿Qué bucle se recomienda para recorrer las propiedades de un objeto?",
        answers: [
            "a) for",
            "b) while",
            "c) for...in",
            "d) forEach"
        ],
        correct: 2
    },
    {
        question: "¿Qué método se puede usar para obtener solo las propiedades propias de un objeto (no heredadas)?",
        answers: [
            "a) Object.keys()",
            "b) Object.getOwnPropertyNames()",
            "c) Object.entries()",
            "d) Object.values()"
        ],
        correct: 0
    },
    {
        question: "¿Qué significa JSON?",
        answers: [
            "a) Java Standard Object Notation",
            "b) JavaScript Object Notation",
            "c) JavaScript Oriented Notation",
            "d) Java Script Output Network"
        ],
        correct: 1
    },
    {
        question: "¿Qué limitación tiene JSON respecto a los objetos JavaScript?",
        answers: [
            "a) No permite números",
            "b) No permite propiedades",
            "c) No permite métodos",
            "d) No permite cadenas"
        ],
        correct: 2
    },
    {
        question: "¿Qué método convierte un objeto JavaScript a una cadena JSON?",
        answers: [
            "a) JSON.parse()",
            "b) JSON.stringify()",
            "c) JSON.convert()",
            "d) JSON.encode()"
        ],
        correct: 1
    },
    {
        question: "¿Qué método convierte una cadena JSON en un objeto JavaScript?",
        answers: [
            "a) JSON.stringify()",
            "b) JSON.decode()",
            "c) JSON.parse()",
            "d) JSON.toObject()"
        ],
        correct: 2
    },
    {
        question: "En JavaScript, los prototipos permiten:",
        answers: [
            "a) Copiar métodos en cada instancia",
            "b) Enlazar objetos a una plantilla común",
            "c) Evitar la herencia",
            "d) Desactivar el polimorfismo"
        ],
        correct: 1
    },
    {
        question: "¿Dónde se definen las propiedades y métodos compartidos en JavaScript?",
        answers: [
            "a) En la instancia del objeto",
            "b) En la propiedad prototype del constructor",
            "c) En el operador new",
            "d) En el método init"
        ],
        correct: 1
    },
    {
        question: "¿Qué propiedad interna enlaza un objeto con su prototipo?",
        answers: [
            "a) __proto__",
            "b) prototype",
            "c) parent",
            "d) super"
        ],
        correct: 0
    },
    {
        question: "¿Qué ocurre si se modifica un prototipo en tiempo de ejecución?",
        answers: [
            "a) Los objetos existentes no se ven afectados",
            "b) Solo los nuevos objetos se actualizan",
            "c) Todos los objetos enlazados al prototipo se actualizan",
            "d) Se produce un error de ejecución"
        ],
        correct: 2
    },
    {
        question: "¿Cuál de los siguientes es un objeto predefinido en JavaScript?",
        answers: [
            "a) Vehicle",
            "b) String",
            "c) User",
            "d) Database"
        ],
        correct: 1
    },
    {
        question: "¿Cómo se puede crear un objeto String en JavaScript?",
        answers: [
            "a) Solo como primitiva",
            "b) Solo con new String()",
            "c) Como primitiva o con new String()",
            "d) Solo con comillas dobles"
        ],
        correct: 2
    },
    {
        question: "¿Qué método devuelve el carácter en una posición específica de una cadena?",
        answers: [
            "a) char()",
            "b) charAt()",
            "c) getChar()",
            "d) characterAt()"
        ],
        correct: 1
    },
    {
        question: "¿Qué método convierte una cadena a mayúsculas?",
        answers: [
            "a) upper()",
            "b) toUpper()",
            "c) toUpperCase()",
            "d) convertToUpper()"
        ],
        correct: 2
    },
    {
        question: "¿Qué representa un objeto Date en JavaScript?",
        answers: [
            "a) Un día de la semana",
            "b) Milisegundos desde el 1/1/1970 UTC",
            "c) Una cadena de texto con la fecha",
            "d) Un número entero aleatorio"
        ],
        correct: 1
    },
    {
        question: "¿Qué método devuelve el año con cuatro dígitos?",
        answers: [
            "a) getYear()",
            "b) getFullYear()",
            "c) year()",
            "d) getDate().year"
        ],
        correct: 1
    },
    {
        question: "¿Qué valor devuelve getMonth() para enero?",
        answers: [
            "a) 1",
            "b) 0",
            "c) -1",
            "d) 12"
        ],
        correct: 1
    },
    {
        question: "¿Qué método estático devuelve los milisegundos actuales desde 1970?",
        answers: [
            "a) Date.getTime()",
            "b) Date.now()",
            "c) new Date().now",
            "d) Date.current()"
        ],
        correct: 1
    },
    {
        question: "¿Qué objeto contiene constantes matemáticas como π?",
        answers: [
            "a) Number",
            "b) Math",
            "c) Calc",
            "d) Constant"
        ],
        correct: 1
    },
    {
        question: "¿Qué método redondea un número al entero superior?",
        answers: [
            "a) Math.round()",
            "b) Math.floor()",
            "c) Math.ceil()",
            "d) Math.trunc()"
        ],
        correct: 2
    },
    {
        question: "¿Qué devuelve Math.random()?",
        answers: [
            "a) Un número entero entre 0 y 100",
            "b) Un número decimal entre 0 (incluido) y 1 (excluido)",
            "c) Un número entero aleatorio",
            "d) Siempre 0.5"
        ],
        correct: 1
    },
    {
        question: "¿Qué valor inicial tiene un objeto Boolean si se le pasa una cadena vacía?",
        answers: [
            "a) true",
            "b) false",
            "c) null",
            "d) undefined"
        ],
        correct: 1
    },
    {
        question: "¿Qué tipo de patrón usan las expresiones regulares?",
        answers: [
            "a) Numérico",
            "b) Lógico",
            "c) De coincidencia en cadenas",
            "d) De comparación de objetos"
        ],
        correct: 2
    },
    {
        question: "¿Cómo se crea una expresión regular literal en JavaScript?",
        answers: [
            "a) Con comillas dobles",
            "b) Con /patrón/",
            "c) Con new Pattern()",
            "d) Con {patrón}"
        ],
        correct: 1
    },
    {
        question: "¿Qué método de expresión regular devuelve true si hay coincidencia?",
        answers: [
            "a) match()",
            "b) find()",
            "c) test()",
            "d) check()"
        ],
        correct: 2
    },
    {
        question: "¿Qué modificador se usa para ignorar mayúsculas/minúsculas?",
        answers: [
            "a) g",
            "b) m",
            "c) i",
            "d) x"
        ],
        correct: 2
    },
    {
        question: "¿Qué símbolo fuerza que la cadena empiece con un patrón?",
        answers: [
            "a) $",
            "b) ^",
            "c) *",
            "d) +"
        ],
        correct: 1
    },
    {
        question: "¿Qué representa el punto (.) en una expresión regular?",
        answers: [
            "a) Un punto literal",
            "b) Cualquier carácter",
            "c) Fin de línea",
            "d) Espacio en blanco"
        ],
        correct: 1
    },
    {
        question: "¿Qué significan los corchetes [aeiou] en una expresión regular?",
        answers: [
            "a) Coincide con todas las vocales juntas",
            "b) Coincide con cualquier vocal",
            "c) Coincide con una cadena que termina en vocal",
            "d) Coincide solo con \"aeiou\""
        ],
        correct: 1
    },
    {
        question: "¿Qué indica el modificador + en expresiones regulares?",
        answers: [
            "a) Ninguna o una vez",
            "b) Exactamente una vez",
            "c) Una o más veces",
            "d) Cero o más veces"
        ],
        correct: 2
    },
    {
        question: "¿Qué método devuelve un array con información sobre la coincidencia?",
        answers: [
            "a) test()",
            "b) search()",
            "c) exec()",
            "d) matchAll()"
        ],
        correct: 2
    },
    {
        question: "¿Qué representa \\d en una expresión regular?",
        answers: [
            "a) Cualquier letra",
            "b) Cualquier dígito",
            "c) Cualquier espacio",
            "d) Cualquier carácter no alfanumérico"
        ],
        correct: 1
    },
    {
        question: "¿Qué hace String.fromCharCode()?",
        answers: [
            "a) Convierte una cadena a minúsculas",
            "b) Crea una cadena a partir de códigos Unicode",
            "c) Devuelve el primer carácter",
            "d) Codifica una URL"
        ],
        correct: 1
    },
    {
        question: "¿Qué método divide una cadena en un array usando un delimitador?",
        answers: [
            "a) slice()",
            "b) split()",
            "c) cut()",
            "d) break()"
        ],
        correct: 1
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

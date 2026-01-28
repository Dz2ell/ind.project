// Массив объектов с вопросами, вариантами ответов и индексом правильного ответа
const questions = [
    {
        question: "Что такое нетикет?",
        answers: [
            "Правила технического обслуживания сети",
            "Свод правил поведения в интернете", // Правильный ответ (индекс 1)
            "Вид сетевого протокола",
            "Программа для защиты данных"
        ],
        correct: 1
    },
    // ... другие вопросы
];

let currentQuestionIndex = 0;
let score = 0;

// Функция запуска теста
function startTest() {
    document.getElementById('startTestBtn').classList.add('hidden');
    document.getElementById('questionBlock').classList.remove('hidden');
    showQuestion(currentQuestionIndex);
}

// Функция отображения текущего вопроса
function showQuestion(index) {
    const questionObj = questions[index];
    document.getElementById('questionText').textContent = questionObj.question;
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';

    questionObj.answers.forEach((answer, idx) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.dataset.index = idx;
        button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(button);
    });
}

// Функция обработки выбора ответа
function selectAnswer(event) {
    const selectedIdx = parseInt(event.target.dataset.index);
    const correctIdx = questions[currentQuestionIndex].correct;

    // Визуальная обратная связь
    if (selectedIdx === correctIdx) {
        event.target.style.backgroundColor = '#d4edda'; // Зеленый
        score++;
    } else {
        event.target.style.backgroundColor = '#f8d7da'; // Красный
    }
    // ... логика блокировки кнопок и активации кнопки "Далее"
}

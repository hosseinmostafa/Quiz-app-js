let submitBootton = document.querySelector(".submit-button")
let result = document.querySelector(".results");
// ---------------------

let cont = document.querySelector(".count span");
let bulletsInspanQuestions = document.querySelector(".bullets .spans");
function createCount(num) {
    cont.innerHTML = num

    for (let i = 0; i < num; i++) {
        let span = document.createElement("span");
        if (i === 0) {
            span.className = "on"
        }
        bulletsInspanQuestions.appendChild(span);
    }
};

// ---------------------
let rightAnswers = 0;

function chickAnswer(rAnswer, count) {
    let answers = document.getElementsByName("answers");
    let theShosAnswer;

    for (let i = 0; i < answers.length; i++) {
        if (answers[i].checked) {
            theShosAnswer = answers[i].dataset.answer;
        }
    }

    // console.log(theShosAnswer);
    // console.log(rAnswer);

    if (theShosAnswer === rAnswer) {
        rightAnswers++
    }

}

// ---------------------

function getQuestions() {
    let myQuestions = new XMLHttpRequest();

    myQuestions.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {

            // دي عشان نجيب الاسالة ونجولها لجافا اسكربت عشان اعرف اتعامل معاها
            let questions = JSON.parse(this.responseText);
            // console.log(questions);

            // نجيب عدد الاسالة ونحطو في الفنكشن الي عملناها فوق
            let questionsCount = questions.length;
            createCount(questionsCount);

            addQuestions(questions[countNum], questionsCount);

            countdown(5, questionsCount);

            submitBootton.onclick = () => {
                let thisAnswer = questions[countNum].right_answer;
                // console.log(thisAnswer);

                countNum++;

                chickAnswer(thisAnswer, questionsCount);
                clearInterval(countdownInterval);
                countdown(5, questionsCount);

                // هنا بنقلو لما ادوس علي الزورار امسحلي الاسالة والجبات 
                quzeArea.innerHTML = '';

                answersArea.innerHTML = '';

                // بعد كدة هتلي الاندكس الي بعدو او السوال الي بعدو
                addQuestions(questions[countNum], questionsCount);

                handdellBollets()

                showResult(questionsCount)
            }

        }
    }

    myQuestions.open("GET", "html_questions.json", true);
    myQuestions.send();
}

getQuestions();

// ---------------------
function handdellBollets() {
    let bolletSpan = document.querySelectorAll(".bullets .spans span");
    let arryOfSpan = Array.from(bolletSpan);

    arryOfSpan.forEach((span, index) => {
        if (countNum === index) {
            span.className = "on"
        }
    })
}
// ---------------------
function showResult(count) {
    let theResolr;
    if (countNum === count) {
        // console.log("done");
        answersArea.remove();
        submitBootton.remove();
        bulletsInspanQuestions.remove();
        // result.style.display = "block";
        // span.innerHTML = rightAnswers
    }
    if (rightAnswers > count / 2 && rightAnswers === count) {
        theResolr = `<span class="good">Good</span>,${rightAnswers} From ${count} Is Good`;
    } else if (rightAnswers > count / 2) {
        theResolr = `<span class="good">Good</span>,${rightAnswers} From ${count} Is Good`;
    } else if (rightAnswers === count) {
        theResolr = `<span class="perfect">Perfect</span>,${rightAnswers} From ${count} Is Perfect`;
    } else {
        theResolr = `<span class="bad">Bad</span>,${rightAnswers} From ${count} Is Bad`;
    }
    result.innerHTML = theResolr;
}
// ---------------------
let countNum = 0;
let quzeArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");

function addQuestions(obj, ans) {
    if (countNum < ans) {
        let questionsTitle = document.createElement("h2")
        questionsTitle.style.fontWeight = "bold"
        questionsTitle.style.fontSize = "20px"

        let titles = document.createTextNode(obj.title);

        questionsTitle.appendChild(titles);
        quzeArea.appendChild(questionsTitle)

        // create answer
        for (let i = 1; i <= 4; i++) {
            let answer = document.createElement("div");
            answer.className = "answer";

            let inputRedu = document.createElement("input");

            inputRedu.id = `answer_${i}`
            inputRedu.type = "radio";
            inputRedu.name = "answers";
            inputRedu.dataset.answer = obj[`answer_${i}`]

            // label
            let label = document.createElement("label");
            label.htmlFor = `answer_${i}`
            let labelText = document.createTextNode(obj[`answer_${i}`])
            label.appendChild(labelText)

            answer.appendChild(inputRedu);
            answer.appendChild(label);
            answersArea.appendChild(answer);
        }
    }
}

// ---------------------
let countdownInterval;
let countdownElement = document.querySelector(".countdown");
function countdown(duration, count) {
    if (countNum < count) {
        let minutes, seconds;
        countdownInterval = setInterval(function () {
            minutes = parseInt(duration / 60);
            seconds = parseInt(duration % 60);

            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;

            countdownElement.innerHTML = `${minutes}:${seconds}`;

            if (--duration < 0) {
                clearInterval(countdownInterval);
                submitBootton.click();
            }
        }, 1000);
    }
}
// ---------------------
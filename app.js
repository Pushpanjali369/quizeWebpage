const questions = [
    {
        'question':'Inside which HTML element do we put the JavaScript?',
        'a' : '<javascript>',
        'b' :'<scripting>',
        'c':'<js>',
        'd':'<script>',
        'correct':'d'


    },
    {
        'question':'How do you create a function in JavaScript?',
        'a' : 'fuction = myfunction()',
        'b' : 'fuction myfunction()',
        'c' : 'fuction:myfunction()',
        'd' : 'fuction { myfunction()}',
        'correct':'b'


    },
    {
        'question':'Where is the correct place to insert a JavaScript?',
        'a' : 'The <head> section',
        'b' :'The <body> section',
        'c':'a and b both',
        'd':'none of these',
        'correct':'b'   
    },

      {
        'question':'What is the correct syntax for referring to an external script called "xxx.js"?',
        'a' : '<script name="xxx.js">',
        'b' :'<script href="xxx.js">',
        'c':'<script src="xxx.js">',
        'd':'All of these',
        'correct':'c'   
    },
        {
        'question':' The external JavaScript file must contain the <script> tag.',
        'a' : 'true',
        'b' :'false',
        'correct':'b'   
    },
    {
        'question':'How do you write "Hello World" in an alert box?',
        'a' : 'msgBox("hello world")',
        'b' :'msg("hello world")',
        'c' :'alert("hello world")',
        'd' :'alertBox("hello world")',
        'correct':'c' 

    },
    {
        'question':'How do you call a function named "myFunction"?',
        'a' :'myFunction()',
        'b' :'call function myFunction()',
        'c' :'call myFunction()',
        'd' :'a and b both',
        'correct':'a'  
    },
    {
        'question':'How to write an IF statement in JavaScript?',
        'a' :'if i == 5 then',
        'b' :'if(i==5)',
        'c' :'if i = 5 then',
        'd' :'if i=5',
        'correct':'b'  
    },
    {
        'question':'How does a WHILE loop start?',
        'a' :'while(i<=10)',
        'b' :'while(i<=10;i++)',
        'c' :'while i=1 to 10',
        'd' :'none of these',
        'correct':'a'    
    }
]

let index = 0;
let total = questions.length;
let right = 0, wrong = 0;
const queBox = document.getElementById("queBox");
const optionInputs = document.querySelectorAll(".Options");

const loadQuestion = () => {
    if(index === total){
        return endQuiz();
    }
    reset();
    const data = questions[index]
    queBox.innerText = `${index+1})${data.question}`;
    optionInputs[0].nextElementSibling.innerText = data.a;
    optionInputs[1].nextElementSibling.innerText = data.b;
    optionInputs[2].nextElementSibling.innerText = data.c;
    optionInputs[3].nextElementSibling.innerText = data.d;
}

const submitQuiz = () => {
    const data = questions[index];
    const ans = getAnswer()
    if(ans === data.correct){
        right++;

    }else {
        wrong++;
    }
    index++;
    loadQuestion();
    return;
}

const getAnswer = () => {
    let answer;
    optionInputs.forEach(
        (input) => {
            if(input.checked){
                answer =  input.value;
            }
        }
    )
    return answer;
}

const reset = () => {
        optionInputs.forEach(
        (input) => {
            input.checked = false;
        }
    )
}

const endQuiz = () => {
    document.getElementById("box").innerHTML = `
    <div style="text-align:center" style="color:#F2AF29">
    <h3> thanks for attempt quiz</h3>
    <h2>${right} /${total} are correct </h2>
    </div>`
}
//initial call
loadQuestion();

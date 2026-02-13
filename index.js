
const hoje = new Date();
const offset = hoje.getTimezoneOffset() * 60000;
const days = ["domingo", "segunda-feira", "terça feira", "quarta-feira", "quinta-feira", "sexta-feira", "sabado"]

const dateInput = document.getElementById('date') 
const monthInput = document.getElementById('start-month') 


const todosList = document.querySelector("#todosDaysList")
const newTodoform = document.querySelector("#newTodoform")

const checkboxDone = document.querySelectorAll(".checkDone")

let todoListObj = JSON.parse(localStorage.getItem("todos")) || {}

const text = document.querySelector("#text")

const mode = document.querySelector("#mode")
const body = document.querySelectorAll("body")[0]



const {year, month, day, dayOfTheWeek} = getDate()
let curMontYear = `${year}-${month}` //  ------>   year / month

const STORAGE_KEYS = {
    TODOS: "todos",
    THEME: "theme"
};
// Busca o tema salvo ou assume 'light' como padrão
const savedTheme = JSON.parse(localStorage.getItem(STORAGE_KEYS.THEME)) || "light-mode";

function toggleTheme(){
    const currentTheme = document.body.classList.contains("dark-mode") ? "light-mode" : "dark-mode";
    applyTheme(currentTheme)
    salveLocalStorage("theme", currentTheme)

}
function applyTheme(theme){
    if(theme === "dark-mode"){
        body.classList.add("dark-mode")
    }else{
        body.classList.remove("dark-mode")
    }

}
mode.addEventListener("change", evt=>{
    toggleTheme()
})


// Abre o calendário ao clicar em qualquer lugar do input
monthInput.addEventListener("click", () => {
    monthInput.showPicker(); 
});


function formatedDate(date){
    const da = date 
    return{
        year: da.getFullYear(),
        day: (da.getDate()).toString().padStart(2, "0"),
        month: (da.getMonth() + 1).toString().padStart(2, "0"),
        dayOfTheWeek:days[da.getDay()]
    }
}
function getDate(){
    return formatedDate(new Date())
}

monthInput.addEventListener("change", evt=>{
    curMontYear = evt.target.value 
    render()

})



function salveLocalStorage(key, data){
    localStorage.setItem(key, JSON.stringify(data))
}

function getPercentage(todos){   
    const done = todos.filter(t=>t.isDone).length
    const percentage = (done /todos.length )* 100
    return percentage.toFixed(0)

}
function getRatio(todos){
    const done = todos.filter(t=>t.isDone).length
    return `${done} / ${todos.length}`

}
function htmlStrutcture(filtered, year, month){
    
    const tod = Object.keys(filtered).sort((a, b)=>Number(b)-Number(a)).map(day=>
    filtered[day].todos.length ?
    `<li class="daily-list">
    <div class="card-header">
    <span class="day">
        <span>${day.toString().padStart(2, "0")} - </span>
        <span>${filtered[day].dayOfTheWeek}</span>
    </span>
    <span class="ratio">${getRatio(filtered[day].todos)}</span>
    </div>
        <ul class="todoList">
        ${filtered[day].todos.map(todo=>

        `
            <li>
                <label>
                    <input type="checkbox" 

                    class = "checkDone" 
                    data-id=${todo.id} 
                    data-date=${day}-${month}-${year}
                    ${todo.isDone ? "checked":""}
                    />

                    <span class="${"todoName " + (todo.isDone? "done" :"")}">${todo.todo}</span>
                </label>
                <button id=${todo.id} class="delete" data-id=${todo.id} data-date=${day}-${month}-${year}>x</button>
            </li>
        `
        ).join("")}
        </ul>
        
        </li>`:""

    )
    return tod
}
function isThereATodoList(todoListObj, year, month){
    if(!Object.keys(todoListObj)) return false
    if(!todoListObj[year]) return false
    if(!todoListObj[year][month]) return false
    return true


}
function render(){
    const [year, month] = curMontYear.split("-")
    console.log(curMontYear, year, month)

    let html = ""
    if(isThereATodoList(todoListObj, year, month)){
        const filtered = todoListObj[year][month]
        html = htmlStrutcture(filtered, year, month)
    }else{
        html = [`<li>Nenhuma tarefa para esse mes</li>`]

    }
    todosList.innerHTML = html.join("")
    salveLocalStorage(STORAGE_KEYS.TODOS, todoListObj)
}
function setDone(id, date){
    const [day, month, year] = date.split("-")

    const filtered = todoListObj[year][month][day].todos.map(todo=>todo.id == id  ? { ...todo, isDone:!todo.isDone} : todo)
    todoListObj[year][month][day].todos = filtered
    render()
}
function deleteTodo(id, date){
    const [day, month, year] = date.split("-")
    console.log(todoListObj[year][month][day], id)


    const filtered = todoListObj[year][month][day].todos.filter(todo=>todo.id != id)
    console.log(filtered)
    todoListObj[year][month][day].todos = filtered
    render()
}
function addTodo(todo, date){ 
    const {year, month, day, dayOfTheWeek} = date
    console.log(typeof year,typeof month, typeof day)

    if(!todoListObj[year]) todoListObj[year] = {}
    if(!todoListObj[year][month]) todoListObj[year][month] = {}
    if(!todoListObj[year][month][day]) todoListObj[year][month][day] = {dayOfTheWeek, todos:[]}


    if(!todoListObj[year]) {            
        todoListObj[year][month][day] = {todos:[]}
    }
    todoListObj[year][month][day].todos.push({ id:Date.now(), todo:todo, isDone:false})
    render()
}
function sucessErrorMessage(IsSucess){
    const message = document.querySelector("#message")

        message.classList.remove("error", "sucess")


    if(IsSucess){

        message.classList.add("sucess")
        message.innerHTML = "Todo adicionado com sucesso"

    }else{
        message.classList.add("error")

        message.innerHTML = "Campo obrigatorio"
        
    }
    setTimeout(()=>{
        message.classList.remove("error", "sucess")
        message.textContent = ""

    }, 2000)


}
function clearForm(field){
    field.value = "";
    field.focus();
}
newTodoform.addEventListener("submit", evt=>{
    evt.preventDefault()
    const form = new FormData(newTodoform)
    const todo = form.get("todo")
    if(!!!todo.trim()) {
        sucessErrorMessage(false)
        return
    }


    const dateString = form.get("date"); // Recebe "2026-02-09"
    const [y, m, d] = dateString.split("-");

    // Ao passar os números separadamente, o JS usa o Horário Local
    const da = new Date(y, m - 1, d); 
    
    const dat = formatedDate(da)
    addTodo(todo, dat)
    sucessErrorMessage(true)
    
    clearForm(evt.target.elements.todo)

})
todosList.addEventListener("click", evt=>{
    console.log(evt.target.type)
    
    if(evt.target.classList.contains("delete")){
        deleteTodo(evt.target.dataset.id, evt.target.dataset.date)
        return 
    }
    if(evt.target.type == "checkbox"){
        setDone(evt.target.dataset.id, evt.target.dataset.date)
    }
})

function init(){
    render()
    applyTheme(savedTheme);
    mode.checked = savedTheme === "dark-mode"
    
    monthInput.valueAsDate = new Date(hoje - offset);
    dateInput.valueAsDate = new Date(hoje - offset);


}
init()
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function s(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(t){if(t.ep)return;t.ep=!0;const n=s(t);fetch(t.href,n)}})();const l=new Date,f=l.getTimezoneOffset()*6e4,k=["domingo","segunda-feira","terça feira","quarta-feira","quinta-feira","sexta-feira","sabado"],E=document.getElementById("date"),d=document.getElementById("start-month"),y=document.querySelector("#todosDaysList"),m=document.querySelector("#newTodoform");document.querySelectorAll(".checkDone");let r=JSON.parse(localStorage.getItem("todos"))||{};document.querySelector("#text");const S=document.querySelector("#mode"),g=document.querySelectorAll("body")[0],{year:v,month:w}=N();let u=`${v}-${w}`;const D={TODOS:"todos",THEME:"theme"},p=JSON.parse(localStorage.getItem(D.THEME))||"light-mode";function q(){const e=document.body.classList.contains("dark-mode")?"light-mode":"dark-mode";L(e),$("theme",e)}function L(e){e==="dark-mode"?g.classList.add("dark-mode"):g.classList.remove("dark-mode")}S.addEventListener("change",e=>{q()});d.addEventListener("click",()=>{d.showPicker()});function T(e){const o=e;return{year:o.getFullYear(),day:o.getDate().toString().padStart(2,"0"),month:(o.getMonth()+1).toString().padStart(2,"0"),dayOfTheWeek:k[o.getDay()]}}function N(){return T(new Date)}d.addEventListener("change",e=>{u=e.target.value,i()});function $(e,o){localStorage.setItem(e,JSON.stringify(o))}function M(e){return`${e.filter(s=>s.isDone).length} / ${e.length}`}function I(e,o,s){return Object.keys(e).sort((t,n)=>Number(n)-Number(t)).map(t=>e[t].todos.length?`<li class="daily-list">
    <div class="card-header">
    <span class="day">
        <span>${t.toString().padStart(2,"0")} - </span>
        <span>${e[t].dayOfTheWeek}</span>
    </span>
    <span class="ratio">${M(e[t].todos)}</span>
    </div>
        <ul class="todoList">
        ${e[t].todos.map(n=>`
            <li>
                <label>
                    <input type="checkbox" 

                    class = "checkDone" 
                    data-id=${n.id} 
                    data-date=${t}-${s}-${o}
                    ${n.isDone?"checked":""}
                    />

                    <span class="${"todoName "+(n.isDone?"done":"")}">${n.todo}</span>
                </label>
                <button id=${n.id} class="delete" data-id=${n.id} data-date=${t}-${s}-${o}>x</button>
            </li>
        `).join("")}
        </ul>
        
        </li>`:"")}function A(e,o,s){return!(!Object.keys(e)||!e[o]||!e[o][s])}function i(){const[e,o]=u.split("-");console.log(u,e,o);let s="";if(A(r,e,o)){const a=r[e][o];s=I(a,e,o)}else s=["<li>Nenhuma tarefa para esse mes</li>"];y.innerHTML=s.join(""),$(D.TODOS,r)}function x(e,o){const[s,a,t]=o.split("-"),n=r[t][a][s].todos.map(c=>c.id==e?{...c,isDone:!c.isDone}:c);r[t][a][s].todos=n,i()}function H(e,o){const[s,a,t]=o.split("-");console.log(r[t][a][s],e);const n=r[t][a][s].todos.filter(c=>c.id!=e);console.log(n),r[t][a][s].todos=n,i()}function P(e,o){const{year:s,month:a,day:t,dayOfTheWeek:n}=o;console.log(typeof s,typeof a,typeof t),r[s]||(r[s]={}),r[s][a]||(r[s][a]={}),r[s][a][t]||(r[s][a][t]={dayOfTheWeek:n,todos:[]}),r[s]||(r[s][a][t]={todos:[]}),r[s][a][t].todos.push({id:Date.now(),todo:e,isDone:!1}),i()}function h(e){const o=document.querySelector("#message");o.classList.remove("error","sucess"),e?(o.classList.add("sucess"),o.innerHTML="Todo adicionado com sucesso"):(o.classList.add("error"),o.innerHTML="Campo obrigatorio"),setTimeout(()=>{o.classList.remove("error","sucess"),o.textContent=""},2e3)}function j(e){e.value="",e.focus()}m.addEventListener("submit",e=>{e.preventDefault();const o=new FormData(m),s=o.get("todo");if(!s.trim()){h(!1);return}const a=o.get("date"),[t,n,c]=a.split("-"),O=new Date(t,n-1,c),b=T(O);P(s,b),h(!0),j(e.target.elements.todo)});y.addEventListener("click",e=>{if(console.log(e.target.type),e.target.classList.contains("delete")){H(e.target.dataset.id,e.target.dataset.date);return}e.target.type=="checkbox"&&x(e.target.dataset.id,e.target.dataset.date)});function F(){i(),L(p),S.checked=p==="dark-mode",d.valueAsDate=new Date(l-f),E.valueAsDate=new Date(l-f)}F();

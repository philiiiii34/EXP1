
const experiments=[
{title:"Ballonrakete",type:"physik",material:"Ballon, Strohhalm, Schnur, Tape",desc:"Ballon aufblasen und an einer Schnur entlang sausen lassen."},
{title:"Papierbrücke",type:"physik",material:"Papier, Bücher, Münzen",desc:"Teste welche Papierform die meisten Münzen trägt."},
{title:"Magnetfeld",type:"physik",material:"Magnet, Eisenfeilspäne",desc:"Magnetfeld sichtbar machen."},

{title:"Unsichtbare Tinte",type:"chemie",material:"Zitrone, Papier",desc:"Nachricht mit Zitronensaft schreiben."},
{title:"Rotkohl-Indikator",type:"chemie",material:"Rotkohl, Wasser, Essig",desc:"pH‑Indikator herstellen."},
{title:"Öl vs Wasser",type:"chemie",material:"Öl, Wasser, Glas",desc:"Warum mischt sich Öl nicht?"},

{title:"Mini‑Ökosystem",type:"biologie",material:"Glas, Erde, Pflanze",desc:"Geschlossenes Ökosystem bauen."},
{title:"DNA Erdbeere",type:"biologie",material:"Erdbeere, Salz, Alkohol",desc:"DNA sichtbar machen."},
{title:"Hefe‑Ballon",type:"biologie",material:"Hefe, Zucker, Flasche",desc:"CO2 Produktion beobachten."},

{title:"Wasserfilter",type:"umwelt",material:"Sand, Kies, Flasche",desc:"Eigenen Wasserfilter bauen."},
{title:"Regenmesser",type:"umwelt",material:"Flasche, Lineal",desc:"Niederschlag messen."},
{title:"Sonnenofen",type:"umwelt",material:"Pizza Karton, Folie",desc:"Sonnenenergie nutzen."}
]

const grid=document.getElementById("experiments")
const detail=document.getElementById("experimentDetail")

function render(filter="all"){
grid.innerHTML=""
experiments
.filter(e=>filter==="all"||e.type===filter)
.forEach((exp,i)=>{

const div=document.createElement("div")
div.className="card"

div.innerHTML=`
<h3>${exp.title}</h3>
<p>${exp.type}</p>
`

div.onclick=()=>openExperiment(i)

grid.appendChild(div)

})
}

function openExperiment(i){

const exp=experiments[i]

detail.classList.remove("hidden")

detail.innerHTML=`
<h2>${exp.title}</h2>

<p><b>Material:</b> ${exp.material}</p>

<p>${exp.desc}</p>

<div class="timer" id="timer">05:00</div>

<button class="primary" onclick="startTimer()">Timer starten</button>

<br><br>

<button onclick="markDone(${i})">Experiment erledigt</button>

<br><br>

<button onclick="closeDetail()">Zurück</button>
`
}

function closeDetail(){
detail.classList.add("hidden")
}

let seconds=300
let interval

function startTimer(){

clearInterval(interval)

interval=setInterval(()=>{

seconds--

let m=Math.floor(seconds/60)
let s=seconds%60

document.getElementById("timer").innerText=
String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")

if(seconds<=0)clearInterval(interval)

},1000)
}

function markDone(i){

let done=JSON.parse(localStorage.getItem("expDone")||"[]")

if(!done.includes(i))done.push(i)

localStorage.setItem("expDone",JSON.stringify(done))

alert("Gespeichert!")

}

document.querySelectorAll(".filters button")
.forEach(btn=>{
btn.onclick=()=>render(btn.dataset.filter)
})

render()

if("serviceWorker" in navigator){
navigator.serviceWorker.register("service-worker.js")
}

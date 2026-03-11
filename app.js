const experiments = [
{ title: "Ballonrakete", type: "physik" },
{ title: "Unsichtbare Tinte", type: "chemie" },
{ title: "Rotkohl-Indikator", type: "chemie" },
{ title: "Mini-Ökosystem", type: "biologie" },
{ title: "Wasserkreislauf im Glas", type: "umwelt" },
{ title: "Statische Elektrizität", type: "physik" },
{ title: "Papierbrücke", type: "physik" },
{ title: "Hefe-Ballon", type: "biologie" },
{ title: "CO2 Feuerlöscher", type: "chemie" },
{ title: "Wasserfilter", type: "umwelt" },
{ title: "Magnetfeld", type: "physik" },
{ title: "Pflanzenwachstum", type: "biologie" },
{ title: "Öl vs Wasser", type: "chemie" },
{ title: "Regenmesser", type: "umwelt" },
{ title: "Sonnenofen", type: "umwelt" },
{ title: "DNA aus Erdbeeren", type: "biologie" }
]

const grid = document.getElementById("experiments")

function render(filter="all"){
grid.innerHTML=""
experiments
.filter(e => filter==="all" || e.type===filter)
.forEach(exp=>{
const div=document.createElement("div")
div.className="card"
div.innerHTML=`<h3>${exp.title}</h3><p>${exp.type}</p>`
grid.appendChild(div)
})
}

render()

document.querySelectorAll(".filters button")
.forEach(btn=>{
btn.onclick=()=>render(btn.dataset.filter)
})

if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("service-worker.js")
}

const API = window.BUILDCONTROL_API_URL || "http://localhost:5000"

async function loadWorkers(){

const res = await fetch(API+"/workers")
const data = await res.json()

const list = document.getElementById("list")
list.innerHTML=""

data.forEach(w=>{
const li=document.createElement("li")
li.innerText=w.name
list.appendChild(li)
})

}

async function addWorker(){

const name=document.getElementById("name").value

await fetch(API+"/workers",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name})

})

loadWorkers()

}

loadWorkers()

const API = window.BUILDCONTROL_API_URL || "http://localhost:5000";

function setStatus(message, isError = false) {
	const status = document.getElementById("status");
	if (!status) return;
	status.textContent = message;
	status.style.color = isError ? "#b3261e" : "#1f5130";
}

async function loadWorkers(){
try {
setStatus("Loading workers...");

const res = await fetch(API+"/workers");
if (!res.ok) {
throw new Error(`API ${res.status}`);
}
const data = await res.json();

const list = document.getElementById("list");
list.innerHTML="";

data.forEach(w=>{
const li=document.createElement("li");
li.innerText=w.name;
list.appendChild(li);
});

setStatus(`Workers loaded: ${data.length}`);
} catch (error) {
setStatus(`API error. Check backend service. (${error.message})`, true);
}

}

async function addWorker(){
try {

const name=document.getElementById("name").value;
if (!name.trim()) {
setStatus("Please enter worker name", true);
return;
}

const res = await fetch(API+"/workers",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name})

});

if (!res.ok) {
throw new Error(`API ${res.status}`);
}

document.getElementById("name").value = "";
setStatus("Worker added");
loadWorkers();
} catch (error) {
setStatus(`Add failed. (${error.message})`, true);
}

}

loadWorkers();

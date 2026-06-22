let countEl = document.getElementById("count")
let saveEl = document.getElementById("save-call")

let count = 0;
function add()
{
    count += 1;
    countEl.innerText = count;
}

function save()
{
    let totalCall = count + " - ";
    saveEl.textContent += totalCall;
    countEl.innerHTML = 0;
    count= 0;
}
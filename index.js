let count = 0
let incramentBtn = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

function plus(){
    count = count+1
    incramentBtn.innerText = count

}

function save(){
    let countStr = ` ${count} - `
    saveEl.textContent += countStr
}

function reset(){
    count = 0
    incramentBtn.textContent = count
}
///////////////   DOM DOCUMENT OBJEKT MODEL  ////////////////////////////////


let text = document.querySelector('.text')

let btn = document.querySelector('.btn')

let btn2 = document.querySelector('.btn2')

btn.addEventListener('click', ()=>{
    text.textContent = 'bye bye'
})
    btn2.addEventListener('click', ()=>{
        text.textContent = 'salom'
    })
    
















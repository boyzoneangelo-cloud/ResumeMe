const btnCreation=document.getElementById('btn1');
const btnbrightItem=document.getElementById('btn2');
const btndarkItem=document.getElementById('btn3');
let vata=document.body;

btnCreation.addEventListener('click', ()=>{
    window.location.href='Cv.html';
})

btnbrightItem.addEventListener('click', ()=>{
    vata.style.backgroundColor="#6491c21e";
})

btndarkItem.addEventListener('click',()=>{
    vata.style.backgroundColor='rgb(0, 0, 0)'
})
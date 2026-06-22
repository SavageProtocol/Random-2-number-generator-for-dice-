const btn = document.getElementById('btn');

const one = document.getElementById('one');

const two = document.getElementById('two');
let min = 1;
let max = 6;
btn.onclick = function(){
    one.textContent=Math.floor(Math.random()*(max-min))+min;
    two.textContent=Math.floor(Math.random()*(max-min))+min;

}
var colour1 = document.querySelector(".red")
colour1.addEventListener("click",function(){
    colour1.style.backgroundColor = "red"
    colour1.style.color = "white"
    colour1.style.border = "none"
})

var colour2 = document.querySelector(".blue")
colour2.addEventListener("click",function(){
    colour2.style.backgroundColor = "blue"
    colour2.style.color = "white"
    colour2.style.border = "none"
})

var colour3 = document.querySelector(".green")
colour3.addEventListener("click",function(){
    colour3.style.backgroundColor = "green"
    colour3.style.color = "white"
    colour3.style.border = "none"
})

var colour4 = document.querySelector(".yellow")
colour4.addEventListener("click",function(){
    colour4.style.backgroundColor = "yellow"
    colour4.style.color = "white"
    colour4.style.border = "none"
})


let inputbox = document.querySelector(".text");
let btn = document.querySelector(".greet");
let navtext = document.querySelector(".navbar h2");
btn.addEventListener("click",function(){
    navtext.innerText += " " +inputbox.value;
});
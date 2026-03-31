let a = document.getElementById("heading");
/*a.classList.add("purple");
a.addEventListener("click",function(){
    a.innerHTML="event:click";
});*/

let themebtn = document.getElementById("themebtn");
themebtn.onclick=function() {
    document.body.classList.toggle("dark-mode");
};
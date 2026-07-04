var popup=document.querySelector(".popup")
var overlay=document.querySelector(".overlay")
var btn=document.getElementById("btn")
 
btn.addEventListener("click",function(){
    overlay.style.display="block"
    popup.style.display="block"
})

var cancel=document.getElementById("cancel")
cancel.addEventListener("click",function(event){
    event.preventDefault()
    overlay.style.display="none"
    popup.style.display="none"
})

var contai=document.querySelector(".container")
var add=document.getElementById("add")
var bt=document.getElementById("booktitle")
var ba=document.getElementById("bookauthor")
var sd=document.getElementById("description")
add.addEventListener("click",function(event){
    event.preventDefault()
    var ddd=document.createElement("div")
    ddd.setAttribute("class","head")
    ddd.innerHTML=`<h2>${bt.value}</h2>
    <h5>${ba.value}</h5>
    <p>${sd.value}</p>
    <button onclick="dlt(event)>Delete</button>`
    contai.append(ddd)
    overlay.style.display="none"
    popup.style.display="none"
})

function dlt(event)
{
    event.target.parentElement.remove()
}
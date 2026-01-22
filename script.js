// select popup-container popup-overlay and button

var popupcontainer=document.querySelector(".popup-container")
var popupoverlay=document.querySelector(".popup-overlay")
var popupbutton=document.getElementById("add-btn-popup")

popupbutton.addEventListener("click",function(){
    popupcontainer.style.display="block"
    popupoverlay.style.display="block"
})

// selecting cancel book

var cancelbook=document.getElementById("cancel-book")

cancelbook.addEventListener("click",function(){
    popupcontainer.style.display="none"
    popupoverlay.style.display="none"
})


// select container,add-book,book-title-input,book-author-input,book-desc-input


var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitle=document.getElementById("book-title-input")
var bookauthor=document.getElementById("book-author-input")
var bookdesc=document.getElementById("book-desc-input")


addbook.addEventListener("click",function(){
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
        <h5>${bookauthor.value}</h5>
        <p>${bookauthor.value}</p>
        <button class="btn" onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupcontainer.style.display="none"
    popupoverlay.style.display="none"
})



function deletebook(event){
    event.target.parentElement.remove()

}
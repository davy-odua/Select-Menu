let selectField = document.getElementById("selectField");
let selectText = document.getElementById("selectText");
let options =document.getElementsByClassName("options");
let list = document.getElementById("list");
let arrow = document.getElementById("arrow");


selectField.onclick = function (){
    list.classList.toggle("hide");
    arrow.classList.toggle("rotate");

}

for (option of options){

    option.onclick = function (){      //The code inside this function will be executed when we will click on this option.

        selectText.innerHTML = this.textContent;
        list.classList.toggle("hide");
        arrow.classList.toggle("rotate");
    }

}







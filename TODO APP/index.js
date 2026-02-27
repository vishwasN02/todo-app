function addtodo(){
    let input = document.getElementById("inputtodo");
    let value = input.value.trim();

    if(value==""){
        alert("Please Type A Todo")
        return;
    }

    let container = document.getElementById("todo_container");
    
    let newtodo = document.createElement("div");
    let text = document.createElement("span");
    text.textContent = value;

    let deletebt = document.createElement("button");
    deletebt.textContent = "DELETE";
    deletebt.onclick = function(){
        container.removeChild(newtodo);
    };

    newtodo.appendChild(text);
    newtodo.appendChild(deletebt);
    container.appendChild(newtodo);

    input.value = ""


}


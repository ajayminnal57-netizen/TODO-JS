
const inputbox = document.querySelector('.inputbox');
const addbtn  = document.querySelector('.addbtn');
const listsection = document.querySelector('.listsection');



const addTodo = () => {
    const inputText = inputbox.ariaValueMax.trim();
    if(inputText.length<= 0){
        alert("You must write something in your to do");
    }

    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerHTML = inputText;
    li.appendChild(p);
    listsection.appendChild(li);
    }
    
 addbtn.addEventListener('click', addTodo);




const inputbox = document.querySelector('.inputbox');
const addbtn  = document.querySelector('.addbtn');
const listsection = document.querySelector('.listsection');


const addTodo = () => {

    const inputText = inputbox.value.trim();

    if (inputText.length <= 0) {
        alert("You must write something in your todo");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("cardlist");

    const p = document.createElement("p");
    p.textContent = inputText;

    const removebtn = document.createElement("button");
    removebtn.textContent = "Remove";
    removebtn.classList.add("removebtn");

    removebtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(p);
    li.appendChild(removebtn);

    listsection.appendChild(li);

    inputbox.value = "";
};

addbtn.addEventListener('click', addTodo);



// const addTodo = () => {
//     const inputText = inputbox.value.trim();
//     if(inputText.length <= 0){
//         alert("You must write something in your to do");
//         return;
//     }

//     const li = document.createElement("li");
//     const p = document.createElement("p");
//     p.innerHTML = inputText;
//     li.appendChild(p);
//     listsection.appendChild(li);
//     }
    
//  addbtn.addEventListener('click', addTodo);



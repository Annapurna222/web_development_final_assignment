/*SELECTING ELEMENT*/

const title = document.getElementById("title"); //getElementById
const children = document.getElementsByClassName("child"); //getElementsByClassName
const divs = document.getElementsByTagName("div"); //getElementsByTagName
const firstChild = document.querySelector(".child"); //querySelector
const allListItems = document.querySelectorAll(".listItem"); //querySelectorAll

//console.log(title);
//console.log(children);
//console.log(divs);
//console.log(firstChild);
//console.log(allListItem);

const list = document.getElementById("nodeList");
const img = document.getElementById("image");
const input = document.getElementById("inputBox");

//READING CONTENT

console.log(title.innerText);
console.log(title.textContent);
console.log(title.innerHTML);
console.log(list.innerHTML);

/*ADD / REMOVE LIST NODES */
let count = list.children.length;

document.getElementById("addItem").addEventListener("click", () => {
    const li = document.createElement("li"); //element node
    li.textContent = "Node Item " + ++count; //text  node
    li.className = "listItem";
    list.appendChild(li);
});

document.getElementById("removeItem").addEventListener("click", () => {
    if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
        count--;
    }
});

/* MAIN DOM MANIPULATION BUTTON */

document.getElementById("manipulateBtn").addEventListener("click", () => {
    //CHANGING CONTENT
    title.textContent = "DOM Manipulated Successfully"; //modify text
    firstChild.innerHTML = "<b> HTML Replaced Dynamically </b>" //replace text
    debugger;


    /* CHANGING ATTRIBUTES */

    img.setAttribute("src", "https://th.bing.com/th/id/OIP.uSiKsNcoozrK5PQnQKJeqwHaEK?w=186&h=104&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"); //setAttribute
    console.log(img.getAttribute("src")); //getattribute

    input.value = "Updated using DOM"; //direct property

    /*STYLING WITH DOM */

    title.style.color = "#8e44ad"; //element.style.property
    title.style.fontSize = "2rem";

    children[0].classList.add("highlight"); // add class
    children[1].classList.toggle("highlight"); //toggle class
});

/* EVENT DELEGATION FOR LIST ITEMS */
list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("highlight");

    }
});

/* DOM TRAVERSING */



// Parent / Child
console.log(firstChildPara.parentNode);
console.log(parentDiv.children);
console.log(parentDiv.firstElementChild);
console.log(parentDiv.lastElementChild);

// Siblings
const secondChildPara = firstChildPara.nextElementSibling;
console.log(secondChildPara);
console.log(secondChildPara.previousElementSibling);

// List Traversing
const firstListItem = document.querySelector("#nodeList li");
console.log(firstListItem.parentNode);
console.log(firstListItem.nextElementSibling);
console.log(firstListItem.previousElementSibling);







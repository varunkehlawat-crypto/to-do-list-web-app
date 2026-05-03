console.log("script loader")
const input = document.getElementById("input");
const time = document.getElementById("datetime");
const description = document.getElementById("description");
const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
    if (input.value === "") {
        alert("please enter Title");
        return;
    }
    else if(time.value === ""){
        alert("please enter Time");
        return;
    }
    else if(description.value === ""){
        alert("please enter Task");
        return;
    }
    else{
    const heading = document.createElement("h2");
    const timetext = document.createElement("span");
    const descriptiontext = document.createElement("p");
    const box = document.createElement("div");
    box.classList.add("box");
    heading.innerText = input.value;
    timetext.innerText = datetime.value;
    descriptiontext.innerText = description.value;
    box.appendChild(heading);  
    box.appendChild(timetext); 
    box.appendChild(descriptiontext); 
    input.value = ""; 
    time.value = ""; 
    description.value = ""; 
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerText = "x";
    deleteBtn.addEventListener("click", () => {
        deleteBtn.parentElement.remove();
    });
    box.appendChild(deleteBtn);
    document.getElementsByClassName("right-box")[0].appendChild(box);
}});







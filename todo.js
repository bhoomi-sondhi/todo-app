document.getElementById("addbtn").addEventListener("click",addTask);
document.getElementById("taskInput").addEventListener("keydown",function(e){
    if(e.key === "Enter"){
        addTask();
    }
});


function addTask(){
    const taskInput=document.getElementById("taskInput");
    const taskText=taskInput.value.trim();
    if(taskText===" "){
        alert("Please enter a task");
        return;
    }
const li=document.createElement("li");
li.innerHTML=`<span class="task-text">${taskText}</span>
<div> <button class="complete"><i class="fa-solid fa-check"></i></button> <button class="delete"><i class="fa-solid fa-xmark"></i></button></div>`;
document.getElementById("tasklist").appendChild(li);
taskInput.value=" ";

li.querySelector(".complete").addEventListener("click",()=>{
li.querySelector(".task-text").classList.toggle("complete")
});

li.querySelector(".delete").addEventListener("click",()=>{
li.remove();
});
}
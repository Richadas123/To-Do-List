
const task=document.querySelector("#task");
const btn=document.querySelector("#btn");
const allTasks=document.querySelector("#allTasks");


btn.addEventListener("click", ()=>{

    const taskInput=task.value.trim();

    if(!taskInput){
        alert("Enter a task");
        return;
    }


    const parent=document.createElement('div');
    parent.style.padding="10px";
    parent.style.fontSize="25px";

    const addedTask=document.createElement('span');
    addedTask.textContent=taskInput;
    addedTask.style.fontWeight="bold";
    addedTask.style.padding="15px";


    const doneButton=document.createElement('button');
    doneButton.textContent="Done";
    doneButton.style.padding="8px";
    doneButton.style.fontSize="20px"
    

    const deleteButton=document.createElement('button');
    deleteButton.textContent="Delete";
    deleteButton.style.padding="8px";
    deleteButton.style.fontSize="20px"
    deleteButton.style.marginLeft="10px";

    doneButton.addEventListener("click", ()=>{
        addedTask.style.color="green";
    })

    deleteButton.addEventListener("click", ()=>{
        parent.remove();
    })

    parent.append(addedTask,doneButton,deleteButton);
    allTasks.append(parent);

    task.value="";
})







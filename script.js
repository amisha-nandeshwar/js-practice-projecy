const inputDiv= document.getElementById("myTask");
const buttonDiv = document.getElementById("myBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
buttonDiv.addEventListener("click",()=>{
if(inputDiv.value.length===0){
   alert("please write your task");
}else{
   let newItem=document.createElement("li");
   taskList.appendChild(newItem);
   let newList = document.createElement("span");
   newList.textContent = inputDiv.value;
   newItem.appendChild(newList);
   let deleteBtn =document.createElement("button");
   deleteBtn.textContent="delete❌";
    newItem.appendChild(deleteBtn);
    deleteBtn.addEventListener("click",()=>{
      newItem.remove();
    });
    let editBtn = document.createElement("button");
    editBtn.textContent = "edit✏️";
    newItem.appendChild(editBtn);
    editBtn.addEventListener("click",()=>{
     let newTask= prompt("edit your task:",newList.textContent);
      if(newTask!==null&&newTask!==""){
      newList.textContent=newTask;
      }
    });
}
inputDiv.value="";
});
clearBtn.addEventListener("click",()=>{
   if(confirm("are you want sure all delete task")){
   taskList.innerHTML="";
   }
});
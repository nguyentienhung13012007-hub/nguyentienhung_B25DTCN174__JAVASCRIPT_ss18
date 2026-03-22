
let todos = [
    {id: "P01", task: "nghe nhạc ", isDone: true },
    {id: "P02", task: "chơi game  ", isDone: true },
    {id: "P03", task: "đá bóng  ", isDone: false },
];

let listTaskEl = document.getElementById("list");
let input =document.getElementById("task")
let btn=document.getElementsByTagName("button")[0]
let btnConfirmUpdate=document.getElementById("confirm_update")

const handleRenderData = () => {
    todos=JSON.parse(localStorage.getItem("arrayToDos")) || todos
    localStorage.setItem("arrayToDos",JSON.stringify(todos))
    listTaskEl.innerHTML=""
    todos.forEach((todo) => {
        let itemEl = document.createElement("li");
        itemEl.innerHTML = todo.task;
        itemEl.innerHTML+=` <button onclick="updateTask('${todo.id}')">Update</button> <button onclick="deleteTask('${todo.id}')">Delete</button>`
        listTaskEl.appendChild(itemEl);

    });
};
handleRenderData()

let idOrigin=3
btn.addEventListener("click",()=>{
    idOrigin++
   
    let nameTask=input.value.trim()
    let obj={
        id: `P${idOrigin < 10 ? "0" + idOrigin : idOrigin}`,
        task: nameTask,
        isDone: false
    }
    todos.push(obj)
    localStorage.setItem("arrayToDos",JSON.stringify(todos))
    handleRenderData()
    input.value=""
    
})
let indexUp
const updateTask=(id)=>{
    let index=todos.findIndex((el)=>{
        return el.id==id
    })
    indexUp=index
    btn.style.display="none"
    btnConfirmUpdate.style.display="inline"
    input.value=todos[index].task

}
btnConfirmUpdate.addEventListener("click",()=>{
    todos[indexUp].task=input.value
    input.value=""
    btn.style.display="inline"
    btnConfirmUpdate.style.display="none"
    localStorage.setItem("arrayToDos",JSON.stringify(todos))
    handleRenderData()
})
const deleteTask=(id)=>{
    let index=todos.findIndex((el)=>{
        return el.id==id
    })
    todos.splice(index,1)
    localStorage.setItem("arrayToDos",JSON.stringify(todos))
    handleRenderData()
}
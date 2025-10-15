document.addEventListener('DOMContentLoaded',function(){

const todoInput=document.getElementById('todoInput')
const addtodobutton=document.getElementById('addtodobutton')
const todolist=document.getElementById('todolist')
let todos=JSON.parse(localStorage.getItem('todos')) || [];

function rendertodos(){
    todolist.innerHTML='';
    todos.forEach((todo,index) => {
        const listItem=document.createElement('li');
        listItem.className='list-group-item d-flex justify-content-between align-items-center';

        if(todo.completed){
            listItem.classList.add('completed')
        };

        listItem.textContent=todo.text;

        const deletebutton=document.createElement('button')
        deletebutton.className='btn btn-danger btn-sm';
        deletebutton.textContent='X';
        deletebutton.addEventListener('click',()=>{
            deletetodo(index);
        })
        listItem.appendChild(deletebutton);
        listItem.addEventListener('click',()=>{
            toggletodocomplete(index);
        })
        todolist.appendChild(listItem)
    });

    
}
function deletetodo(index){
      todos.splice(index,1);
      savetodos();
      rendertodos();
}
function toggletodocomplete(index){
    todos[index].completed=!todos[index].completed;
    savetodos();
    rendertodos();
}





function addtodo(){
    const taskText=todoInput.value.trim();
    if(taskText==='') return;
    todos.push({text:taskText,completed:false})
    todoInput.value='';
    savetodos();
    rendertodos()
}
function savetodos(){
    localStorage.setItem('todos',JSON.stringify(todos))

}

addtodobutton.addEventListener('click',addtodo);

todoInput.addEventListener('keypress',(event)=>{
    if(event.key==='Enter'){
        addtodo();
    }
})
rendertodos()
})

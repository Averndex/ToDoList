async function load(){
  const res = await fetch("/api/todos");
  const todos = await res.json();

  const ul = document.getElementById("list");
  ul.innerHTML = "";

  todos.forEach(t=>{
    const li = document.createElement("li");
    li.className = t.done ? "done" : "";

    li.innerHTML = `
      ${t.title}
      <div>
        <button onclick="toggle(${t.id})">✔</button>
        <button onclick="removeTodo(${t.id})">✖</button>
      </div>
    `;

    ul.appendChild(li);
  });
}

async function addTodo(){
  const title = document.getElementById("task").value;
  if(!title) return;
  
  await fetch("/api/todos",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({title})
  });

  document.getElementById("task").value = "";
  load();
}

async function toggle(id){
  await fetch("/api/todos/"+id,{ method:"PATCH" });
  load();
}

async function removeTodo(id){
  await fetch("/api/todos/"+id,{ method:"DELETE" });
  load();
}

load();

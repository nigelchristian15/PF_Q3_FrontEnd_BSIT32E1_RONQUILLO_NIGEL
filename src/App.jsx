
import { useEffect, useState } from "react"

const API = "http://localhost:5000/api/todo"

function App(){

  const [todos,setTodos] = useState([])
  const [task,setTask] = useState("")

  const loadTodos = async () => {
    const res = await fetch(API)
    const data = await res.json()
    setTodos(data)
  }

  useEffect(()=>{
    loadTodos()
  },[])

  const addTodo = async () => {
    if(!task) return

    await fetch(API,{
      method:"POST",
      headers:{ "Content-Type":"application/json"},
      body:JSON.stringify({
        task:task,
        isCompleted:false
      })
    })

    setTask("")
    loadTodos()
  }

  const deleteTodo = async (id) => {
    await fetch(API + "/" + id,{ method:"DELETE"})
    loadTodos()
  }

  const toggleTodo = async (todo) => {
    await fetch(API + "/" + todo.id,{
      method:"PUT",
      headers:{ "Content-Type":"application/json"},
      body:JSON.stringify({
        id:todo.id,
        task:todo.task,
        isCompleted:!todo.isCompleted
      })
    })

    loadTodos()
  }

  return (
    <div style={{padding:30,fontFamily:"Arial"}}>
      <h2>React Todo App</h2>

      <input
        value={task}
        onChange={e=>setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(t=>(
          <li key={t.id}>
            <span
              onClick={()=>toggleTodo(t)}
              style={{
                cursor:"pointer",
                textDecoration: t.isCompleted ? "line-through" : "none"
              }}
            >
              {t.task}
            </span>
            <button onClick={()=>deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default App

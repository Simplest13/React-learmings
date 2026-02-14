
function App(){
 const task = [
    { id: 1, text: "Learn React" },
    { id: 2, text: "Build Projects" },
    { id: 3, text: "Master MERN" },
  ];

  return(
    <div>
    <h1>Tasks to do</h1>
    <ul>
      {task.map(task =>(
        <li key={task.id}>{task.text}</li>
      ))}
    </ul>
    </div>
  )
}

export default App

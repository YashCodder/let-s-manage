function Tasklist({tasks,deleteTask,toggleTask}){
    return <div>
        <h2>Tasks List</h2>
        {tasks.length === 0 ?(
            <p>No Tasks yet</p>
        ):(
            tasks.map((task) =>(
                <div key={task.id}>
                    <span onClick={()=> toggleTask(task.id)}
                    style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer"
              }}
              >{task.text}</span>
              <button onClick={()=>deleteTask(task.id)}>Delete</button>
              </div>
            ))
        )}
    </div>
}

export default Tasklist;
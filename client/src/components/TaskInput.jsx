import { useState } from "react"

function TaskInput({addTask}){
    const [value, setvalue] = useState("");
    
    const handleChange= () =>{
        if(!value){
            return;
        }
        addTask(value);
        setvalue("");
    };
    return(
        <>
        <input value={value} onChange={(e) => setvalue(e.target.value)} placeholder="Enter Tasks"></input>
        <button onClick={handleChange}>Add Task</button>
        </>
    )
}

export default TaskInput;
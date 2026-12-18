import { useState } from 'react'
import './TodoApp.css'
import { IoAdd } from "react-icons/io5";
import { MdOutlineDelete } from "react-icons/md";
import { SiTicktick } from "react-icons/si";
import { MdRadioButtonUnchecked } from "react-icons/md";


export function TodoApp() {
    let [inputValue, setInputValue] = useState('');
    let getItemFromLocal = JSON.parse(localStorage.getItem("rTasks")) || [];
    let [tasks, setTasks] = useState(getItemFromLocal);
  

    // console.log(tasks);
    function setItemToLocal(newTasks) {
        localStorage.setItem("rTasks", JSON.stringify(newTasks));
    }
    function AddTask(e) {
        if (inputValue !== "") {
            let uniqeId = crypto.randomUUID();
            let tasksAfterAdd = [...tasks, { id: `${uniqeId}`, taskName: `${inputValue}`, completed: false }];
            setTasks(tasksAfterAdd);
            setItemToLocal(tasksAfterAdd);
            setInputValue('');
        }
    }
    function removeTask(e, id) {
        let tasksAfterDel = tasks.filter((item) => {
            return item.id !== id;
        });
        setTasks(tasksAfterDel);
        setItemToLocal(tasksAfterDel);
    }
    function checkTask(e, id) {
        let tasksWithUpdatedTaskCompleted = tasks.map((item) => item.id === id ? { ...item, completed: !item.completed } : item);
        console.log(tasksWithUpdatedTaskCompleted);
        setTasks(tasksWithUpdatedTaskCompleted);
        setItemToLocal(tasksWithUpdatedTaskCompleted);
    }
                            let sortedTasks = [...tasks].reverse().sort((a, b) => {
  return Number(a.completed) - Number(b.completed);
});

    return (
        <section>
            <div className="input-sec">
                <input type="text" placeholder='What need to be done?' value={inputValue} onChange={(e) => { setInputValue(e.target.value)
                }}
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        AddTask(e)                     
                    } 
                }}
                />
                <button type="button" aria-label="Add task" onClick={(e) => { AddTask(e) }}>
                    <IoAdd />
                </button>
            </div>
            <div className="task-sec">
                <ul>
                    
                    {
                        sortedTasks.map((item) => {
                                return (
                                    <TaskLi key={item.id} id={item.id} taskName={item.taskName} completed={item.completed} checkTask={checkTask} removeTask={removeTask} />
                                )
                        })
                    }
                </ul>
            </div>
        </section>
    )
}

function TaskLi({ id, taskName, completed, checkTask, removeTask }) {
    return (
        <li key={id}>
            <button className='checkBtn' onClick={(e) => { checkTask(e, id) }}>

                {completed ? <SiTicktick /> : <MdRadioButtonUnchecked />}

            </button>
            <span style={ completed ? {textDecoration:"line-through", opacity: 0.5} : {}}>{taskName}</span>
            <button
                type="button"
                className="remove-btn"
                aria-label={`Remove ${taskName}`}
                onClick={(e) => removeTask(e, id)}
            >
                <MdOutlineDelete />
            </button>
        </li>
    )
}
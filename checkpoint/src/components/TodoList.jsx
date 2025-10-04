import React, { useState } from 'react'
import TodoItem from './TodoItem';

function TodoList(){

    const [task, setTasks] = useState([
        {
            id: 1,
            text: 'Doctor Appointment',
            completed: true
        },
        {
            id: 2,
            text: 'Meeting at School',
            completed: false
        }
    ]);

    const [text, setText] = useState('');

    function addTask(text) {
        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };
        setTasks([...task, newTask]);
        setText('');
    }

    function deleteTask(id) {
        setTasks(task.filter(task => task.id !== id));
    }

    function toggleCompleted(id) {
        setTasks(task.map(task => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            } else {
                return task;
            }
        }));
    }

    return (
        <div className='todo-list'>
            <div className='gpCriartask'>
                <input className='taskText' value={text} onChange={e => setText(e.target.value)}/>
                <button className='addButton' onClick={() => addTask(text)}>Criar tarefa</button>
            </div>
            {task.map(task => (
                <TodoItem key={task.id} task={task} deleteTask={deleteTask} toggleCompleted={toggleCompleted}/>
            ))}
        </div>
    );
}
export default TodoList
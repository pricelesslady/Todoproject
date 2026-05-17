import React from 'react'

export const Todo = ({task,togglecomplete,deletetodo,editTodo}) => {
  return (
    <div className='Todo'>
        <p onClick={() => togglecomplete(task.id)} 
        className={`${task.completed ? 'completed' : ""}`}>{task.task}</p>


        <div>
        <i className="fa-solid fa-pen-to-square" onClick={() => editTodo(task.id)}></i>
       <i className="fa-solid fa-trash" onClick={() => deletetodo(task.id)}></i>
        </div>
    </div>
  )
}

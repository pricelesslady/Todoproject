import React ,{useState, useRef} from 'react'


export const EditTodoForm = ({editTodo,task}) => {
    const {value, setValue} = useState(task.task);
    const inputRef = useRef(null);

    function handleSubmit(e) {
    e.preventDefault();
  const inputValue = inputRef.current.value;

  // Prevent adding empty tasks
  if (!inputValue.trim()) return;

  editTodo(inputValue, task.id); 

  // Option 1: Clear the input directly
  inputRef.current.value = task.task; 

    }

  return (
    <form className='TodoForm' onSubmit={handleSubmit}>
        <input type="text" className='todo-input'
         placeholder='Update task?'  defaultValue={task.task}  ref={inputRef}/>
         <button type='submit'  className='todo-btn'>Update Task</button>
    </form>
  )
}

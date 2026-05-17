import React ,{useState, useRef} from 'react'


export const TodoForm = ({addTodo}) => {
    const {value, setValue} = useState("");
    const inputRef = useRef(null);

    function handleSubmit(e) {
    e.preventDefault();
   const inputValue = inputRef.current.value;

    // Prevent adding empty tasks
    if (!inputValue.trim()) return;

    addTodo(inputValue);
    
    // Clear the input field directly in the DOM
    inputRef.current.value = ""; 

    }

  return (
    <form className='TodoForm' onSubmit={handleSubmit}>
        <input type="text" className='todo-input'
         placeholder='What is today task?' ref={inputRef}/>
         <button type='submit'  className='todo-btn'>Add Task</button>
    </form>
  )
}

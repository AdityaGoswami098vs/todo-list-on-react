import React from 'react'

const TodoCard = (props) => {
    const {children, handleDeleteTodo, index, handleEditTodo} = props;
    return (
        <li className='todoItem'>
            {children}
            <div className="actionsContainer">
                <button onClick={() => {
                    handleEditTodo(index)
                }}>
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onClick={() => {
                    handleDeleteTodo()
                }}>
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        </li>
    )
}

export default TodoCard

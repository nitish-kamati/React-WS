import React from 'react'

const TodoList = ( {todos,handdleDelete, handleEdit}) => {
    return (
        <ul className='alltodos'>

        {todos.map((t) => (
            <li className='singletodo'>
                <span className='todoText'>{t.todo}</span> 
                <button onClick={() => handleEdit(t.id)}>Edit</button>
                <button onClick={() => handdleDelete(t.id)}>Delete</button>
            </li>
            ))}
        </ul>
    );
};

export default TodoList;

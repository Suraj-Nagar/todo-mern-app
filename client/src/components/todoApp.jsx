import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo, deleteTodo, fetchTodos } from "../redux/todoSlice";

export default function TodoApp() {
    const [text, setText] = useState('');
    const { items } = useSelector(state => state.todos);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    const handleAdd = () => {
        if (!text) return;
        dispatch(addTodo({ title:text })); 
        setText("");
    }

    return (
        <div>
            <h2>Todo App</h2>

            <input 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="enter todo" 
            />

            <button onClick={handleAdd}>Add</button>

            <ul>
                {items.map(todo => (
                    <li key={todo._id}>
                        {todo.title}

                        <button 
                            onClick={() => dispatch(deleteTodo({ id: todo._id }))}>
                            Delete
                        </button>

                        <button 
                            onClick={() => dispatch(updateTodo({
                                id: todo._id,
                                data: { completed: !todo.completed }
                            }))}>
                            Update todo
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

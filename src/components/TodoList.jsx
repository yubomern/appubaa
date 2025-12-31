import { useSelector, useDispatch } from 'react-redux'
import { toggleTodo, deleteTodo } from '../app/features/todos/todoSlice'

export default function TodoList() {
  const todos = useSelector(state => state.todos.list)
  const dispatch = useDispatch()

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              cursor: 'pointer'
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
        </li>
      ))}
    </ul>
  )
}

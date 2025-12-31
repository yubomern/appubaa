import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../app/features/todos/todoSlice'

export default function TodoInput() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submit = () => {
    if (text.trim()) {
      dispatch(addTodo(text))
      setText('')
    }
  }

  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a todo..."
      />
      <button onClick={submit}>Add</button>
    </div>
  )
}

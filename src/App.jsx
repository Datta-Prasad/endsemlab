import { useReducer } from 'react'
import './App.css'

const initialStudents = [
  { id: 1, name: 'A', status: null },
  { id: 2, name: 'B', status: null },
  { id: 3, name: 'C', status: null },
  { id: 4, name: 'D', status: null },
  { id: 5, name: 'E', status: null },
  { id: 6, name: 'F', status: null },
]

function reducer(state, action) {
  switch (action.type) {
    case 'MARK_PRESENT':
      return state.map(s => s.id === action.id ? { ...s, status: 'present' } : s)
    case 'MARK_ABSENT':
      return state.map(s => s.id === action.id ? { ...s, status: 'absent' } : s)
    case 'RESET':
      return initialStudents.map(s => ({ ...s, status: null }))
    default:
      return state
  }
}

function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents)

  return (
    <div className="app">
      <h1>Student Attendance Tracker</h1>
      <div className="controls">
        <h2>Mark Attendance</h2>
        {students.map(s => (
          <div key={s.id} className="student-control">
            <span>{s.name}</span>
            <div>
              <button onClick={() => dispatch({ type: 'MARK_PRESENT', id: s.id })}>Present</button>
              <button onClick={() => dispatch({ type: 'MARK_ABSENT', id: s.id })}>Absent</button>
            </div>
          </div>
        ))}
      </div>
      <div className="table-container">
        <h2>Attendance List</h2>
        <button onClick={() => dispatch({ type: 'RESET' })}>Reset All</button>
        <table>
          <thead>
            <tr><th>ID</th><th>Student Name</th><th>Status</th></tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.status || 'Pending'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App

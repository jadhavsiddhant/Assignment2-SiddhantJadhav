import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Student from './components/students.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Student/>
      </div></>
  )
}

export default App

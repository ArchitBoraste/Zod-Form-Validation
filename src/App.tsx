import { useState } from 'react'
import './App.css'
import Form from './Form'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container mx-auto'>
      <Form/>
    </div>
  )
}

export default App

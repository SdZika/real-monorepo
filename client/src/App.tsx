import { useState } from 'react'
import { FactorialCalculator } from '../components/FactorialCalculator'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <FactorialCalculator />
      </div>
    </>
  )
}

export default App

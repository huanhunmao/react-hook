import { useState } from 'react'
import ClickCounter from './components/ClickCounter'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ClickCounter/>
    </>
  )
}

export default App

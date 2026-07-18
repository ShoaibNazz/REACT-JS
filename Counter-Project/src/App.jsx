import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)


  //AddValue Function 

  const addValue = () => {
    if (counter === 20) {
      setCounter(0)
    } else {
      setCounter((prevCounter) => prevCounter + 1)
      setCounter((prevCounter) => prevCounter + 1)
      setCounter((prevCounter) => prevCounter + 1)
      setCounter((prevCounter) => prevCounter + 1)


    }
    // console.log("Clicked:", counter)
  }


  //Remove Value Function  

  const removeValue = () => {

    if (counter > 0) {
      setCounter(counter - 1)
    } else {
      setCounter(0)
    }
    // console.log("Clicked:", counter)



  }

  return (
    <>
      <h1>Counter APP</h1>
      <h3>Counter Value:{counter}</h3>
      <br />
      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick={removeValue}>Remove Value</button>
      <br />
      <h1>Final Updated Value :{counter}</h1>

    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card1 from './components/Card1'
import Card2 from './components/Card2'


function App() {
  const [count, setCount] = useState(0)

  // let obj = {
  //   name: "Muhammad Shoaib",
  //   age: 20
  // }

  // let newArr = [1, 2, 3, 4, 5, 6, 7]
  return (
    <>

      <h1 className='bg-green-500 text-black p-4 rounded-2xl' >Tailwind CSS With React</h1>
      {/* <Card1 channel="React Components" data={obj} arr={newArr} /> */}
      <Card1 title="Nature of Mountain" />

      <Card1 title="Visit Mountain" />
      <Card2 btn="Explore more" />
      <Card2 btn="Get Knowledge" />

    </>
  )
}

export default App

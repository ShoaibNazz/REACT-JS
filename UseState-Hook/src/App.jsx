import { useState } from 'react'


function App() {
  const [counter, setCounter] = useState(0)

  const addValue = () => {
    setCounter(counter + 1)
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }



  // Object Changer 

  const [index, setIndex] = useState(0)

  const [num, setNum] = useState({ Name: "Shoaib", Age: 20, Program: "BSCS" })


  const arr = [
    {
      Name: "Muhammad Ahmed",
      Age: 21,
      Program: "BSCS"
    },
    {
      Name: "Muhammad Ali",
      Age: 22,
      Program: "BSIT"
    },
    {
      Name: "Abdul Rehman",
      Age: 20,
      Program: "BSSE"
    },
    {
      Name: "Muhammad Usman",
      Age: 23,
      Program: "BSCS"
    },
    {
      Name: "Hassan Raza",
      Age: 21,
      Program: "BSIT"
    },
    {
      Name: "Hussain Ali",
      Age: 24,
      Program: "BSSE"
    },
    {
      Name: "Muhammad Hamza",
      Age: 20,
      Program: "BSCS"
    },
    {
      Name: "Abdullah Khan",
      Age: 22,
      Program: "BSIT"
    },
    {
      Name: "Muhammad Bilal",
      Age: 25,
      Program: "BSSE"
    },
    {
      Name: "Abdul Basit",
      Age: 21,
      Program: "BSCS"
    },
    {
      Name: "Muhammad Saad",
      Age: 23,
      Program: "BSIT"
    },
    {
      Name: "Talha Ahmed",
      Age: 20,
      Program: "BSSE"
    },
    {
      Name: "Muhammad Zain",
      Age: 22,
      Program: "BSCS"
    },
    {
      Name: "Abu Bakar",
      Age: 24,
      Program: "BSIT"
    },
    {
      Name: "Muhammad Ahsan",
      Age: 21,
      Program: "BSSE"
    },
    {
      Name: "Usama Farooq",
      Age: 23,
      Program: "BSCS"
    },
    {
      Name: "Muhammad Huzaifa",
      Age: 20,
      Program: "BSIT"
    },
    {
      Name: "Ibrahim Ahmed",
      Age: 22,
      Program: "BSSE"
    },
    {
      Name: "Muhammad Hamid",
      Age: 25,
      Program: "BSCS"
    },
    {
      Name: "Owais Ahmad",
      Age: 24,
      Program: "BSIT"
    }
  ]




  const ChangeObj = () => {
    setNum(arr[index])

    setIndex(prev => (prev + 1) % arr.length)
  }
  // setNum(prev => ({ ...prev, Name: elem.Name, Age: elem.Age }))
  // const newNum = { ...num };
  // newNum = elem.Name;
  // newNum.Age = elem.Age
  // setNum(newNum)








  return (
    <>
      <div className='flex flex-col justify-center items-center'>

        {/* Counter APP */}

        <div className='flex justify-center items-center align-middle flex-col bg-red-950 w-150 h-100 rounded-4xl mt-10 '>

          <div className='flex flex-col items-center'>
            <h1 className=' text-5xl font-bold'>Counter APP</h1>
            <h1 className='mt-5 text-2xl font-bold '>Counter Value = {counter} </h1>
          </div>

          <div>
            <button className='px-5 py-3 bg-white rounded-2xl text-black font-bold mt-10 mr-5' onClick={addValue}>Increament</button>
            <button className='px-5 py-3 bg-white rounded-2xl text-black font-bold mt-10' onClick={removeValue}>Decrement</button>
          </div>
          <div className='h-25 w-25 rounded-full bg-green-600 mt-5 flex justify-center items-center' >
            <h1 className=' text-5xl font-bold '>{counter}</h1>
          </div>
        </div>



        {/* Object Changer */}

        <div className='flex justify-center items-center align-middle flex-col bg-gray-950 w-150 h-100 rounded-4xl mt-10 mb-10'>

          <div className='flex flex-col items-center'>
            <h1 className=' text-5xl font-bold'>Object Changer</h1>
            <h1 className='mt-10 text-2xl font-bold h-30 w-100 rounded-2xl bg-gray-300 text-black mt-5 flex justify-center items-center'>Name : {num.Name} <br /> Age : {num.Age} <br />Program : {num.Program}</h1>
          </div>

          <div>
            <button className='px-5 py-3 bg-white rounded-2xl text-black font-bold mt-10 mr-5' onClick={ChangeObj}>Change Object</button>

          </div>

        </div>



      </div>

    </>
  )
}

export default App

import React, { useState } from 'react'

function App() {
  const [title, setTitle] = useState("")

  const submitHandler = (elem) => {
    elem.preventDefault()
    console.log("Form Submitting........ by ", title)
    setTitle("")
  }

  return (
    <>
      <div className='flex flex-col justify-center items-center'>
        <div className='h-50 w-100 bg-gray-950 text-white mt-10 rounded-2xl px-5 py-3'>
          <form
            onSubmit={(elem) => {
              submitHandler(elem)
            }}>
            <label >Enter Your Name : </label>
            <input
              className='b-2xl'
              type="text"
              placeholder='Enter Your name :'
              value={title}
              onChange={(el) => {
                setTitle(el.target.value)
              }} />
            <br />
            <button className='px-5 py-3 bg-white rounded-3xl text-black mt-5'>Submit</button>
          </form>
        </div>
      </div>
    </>


  )
}

export default App
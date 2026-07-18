import { useState, useCallback, useEffect, useRef } from 'react'


function App() {

  //Hooks 

  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // UseRef HOOK

  const passwordRef = useRef(null);

  // Password Generator Function

  const passwordGenerator = useCallback(() => {

    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%&(){}[]?`~+-=";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char)

    }

    setPassword(pass)

  }, [length, numberAllowed, charAllowed, setPassword])


  // Copy Password

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 100)


    window.navigator.clipboard.writeText(password)

  }, [password])


  // useEffect(() => {
  //   passwordGenerator()
  // }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
      <h1 className='text-white text-center text-5xl mt-5'>
        Password Generator
      </h1>
      <div className="w-full max-w-md mx-auto shadow-md
      rounded-lg px-4 my-8 text-orange-500 bg-gray-700 ">
        <h3 className='text-center py-1'>Password Generator</h3>

        <div className="flex shadow rounded-lg overfolw-hidden mt-4 mb-5 ">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white  text-black
            rounded-l-lg "
            placeholder="Password"
            readOnly
            ref={passwordRef} />

          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white  px-3 py-0.5 shrink-0 
          hover:bg-green-800 hover:border-2 transition-all rounded-r-lg cursor-pointer">
            copy
          </button>
        </div>

        <div className="flex text-sm gap-x-4 mb-5">
          <button
            onClick={passwordGenerator}
            className=" bg-green-800 text-white  px-3 py-2 shrink-0 text-2x
          hover:bg-amber-800 hover:border-2 transition-all border-white rounded-lg cursor-pointer">Generate Password</button></div>


        <div className="flex text-sm gap-x-4">

          {/* Range portion */}


          <div className='flex items-center gap-x-1 mb-3'>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label >Length: {length}
            </label>
          </div>

          {/* Numbers Checkbox */}

          <div className='flex items-center gap-x-1 mb-3'>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() => {
                setNumberAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>


          {/* Character checkbox */}


          <div className='flex items-center gap-x-1 mb-3'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id='characterInput'
              onChange={() => {
                setCharAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>

        </div>

      </div>

    </>
  )
}

export default App

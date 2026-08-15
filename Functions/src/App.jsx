import { useState } from 'react'

function App() {

  // btnClicked


  const btnClicked = (val) => {
    console.log("Button was Clicked", val)
  }


  // pageScroling


  const pageScroling = (val) => {
    if (val > 0) {
      console.log("Page Scroll Straight at speed ", val)

    } else {
      console.log("Page Scroll back at speed ", val)

    }

  }


  return (
    <>

      {/* Button */}


      {/* if we can  call the function inside any tags like 
      ----->
       <button 
       onClick={ btnClicked() }
       >Click me</button> 

    then function will be executed without clicked any button 
     Best way to call function in any tag is
      -------> 

     <button 
     onClick={ btnClicked } 
     >Click me</button>

     without paranthesis 
     if we want to do like thing in any cases we can call in another function so that when button clicked function will be executed and also executed inside the function like ------> 
     <button

        onClick={(elem) => {
          btnClicked(elem.target)
        }}

      >Click me</button>
      
     */}


      <button id='btn'
        onClick={(elem) => {
          btnClicked(elem.target)
        }}

      >Click me</button>






      <div onWheel={(elm) => {
        pageScroling(elm.deltaY)

      }}>
        <div className="box1"></div>
        <div className="box2"></div>
        <div className="box3"></div>

      </div>

    </>



  )
}

export default App

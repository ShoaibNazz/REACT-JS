import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp() {


  return (

    <h1>React Execution Process</h1>


  );
}


// Custom Element


// const reactElement = {
//   type: 'a',
//   props: {
//     href: "https:/google.com",
//     target: "_blank"
//   },
//   Children: "Click me to visit google"
// }


//Create element according to React Syntax 

const reactElement = React.createElement(
  'a',
  {
    href: "https://google.com",
    target: "_blank"
  },
  "Click me visit to google"
)

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <MyApp />
  </>
)

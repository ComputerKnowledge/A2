import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1>
      <AppOfToast></AppOfToast>
    </>
  )
}

  
function AppOfToast(){
    const notify = () => toast("Wow so easy!");

    return (
      <div>
        <button onClick={notify} >Notify!</button>
        <ToastContainer />
      </div>
    );
  }

export default App

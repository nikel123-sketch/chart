


import axios from 'axios'
import './App.css'
import { Suspense } from 'react'
import AxiosChart from './commonent/AxiosChart'

const promise=axios.get('Marks.json')
function App() {
  

  return (
    <>
    
    
      <h1 className='text-4xl body'>MD NIKEL ALI</h1>

      <Suspense fallback={<p>loadding....</p>}>
        <AxiosChart promise={promise}></AxiosChart>
        </Suspense>
    </>
  )
}

export default App

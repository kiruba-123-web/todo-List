import Header from'./Header.jsx'
// import Home from './Home.jsx';
import './App.css'
import { lazy, Suspense } from 'react'
import Loading from './Loading.jsx'


const Home=lazy(()=>import("./Home.jsx"));

function App() {
  

  return (
    <>
      <Header />
      <Suspense fallback={<Loading />}>
        <Home />
      </Suspense>
      
           
    </>
  )
}

export default App

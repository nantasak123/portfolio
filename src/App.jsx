// package file
import { BrowserRouter,Route,Routes } from 'react-router-dom'
// css file
import './App.css'
// component file
import Home from './web-page/Home/Home'

function App() {

  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default App

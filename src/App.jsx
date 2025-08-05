
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Pastes from './components/Paste'
import ViewPaste from './components/ViewPaste'

const router = createBrowserRouter(
  [
    {
      path : '/',
      element : 
      <div>
        <Navbar/>
        <Home />
      </div>
    },
    {
      path : '/pastes',
      element : 
      <div>
        <Navbar/>
        <Pastes />
      </div>
    },
    {
      path : '/pastes/:id',
      element : 
      <div>
        <Navbar/>
        <ViewPaste />
      </div>
    }
]);

function App() {
  

  return (
    
      <RouterProvider router={router}/>
    
  )
}

export default App

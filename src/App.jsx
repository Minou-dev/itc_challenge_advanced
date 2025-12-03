import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import './App.css'
import MainPage from './pages/main-page/main-page'

let router = createBrowserRouter([
  {
    path:"/",
    element:<MainPage/>
  }
])

function App() {

  return (
    <RouterProvider router={router}/>
  )
}

export default App
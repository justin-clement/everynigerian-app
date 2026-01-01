import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from "./pages/Homepage"
import Go2School from "./pages/Go2School"
import Article from "./pages/Article"
import KnowAbout from './components/KnowAbout'


const router = createBrowserRouter([
  {path: "/", element: <Homepage />}, 
  {path: "/article/:title", element: <Article /> }, 
  {path: "/go2school", element: <Go2School />}, 
  {path: "/test", element: <KnowAbout />}
]) 

function App() {

    return <RouterProvider router={router} />

}

export default App;

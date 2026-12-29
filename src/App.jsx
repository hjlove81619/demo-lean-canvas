//import Header from "./Header";
import './App.css'
import { createBrowserRouter } from 'react-router-dom'


import Layout from "./components/Layout";
import Home from './pages/Home'
import About, {loader as aboutLoader} from './pages/About'
import Contact, {action as ContactAction} from './pages/Contact'
import ErrorPage from './pages/ErrorPage'
import CanvasDetail from './pages/CanvasDetail'
import About2 from './pages/About2';


const router = createBrowserRouter([
  {
    path : '/',
    element : <Layout/>,
    
    children : [
      {
        path : '',
        element : <Home/>
      },
      {
        path : 'about',
        element : <About/>,
        loader : aboutLoader

      },
      {
        path : 'about2',
        element : <About2/>

      },
      {
        index : true,
        path : 'contact',
        element : <Contact />,
        action : ContactAction
      },
      {
        path :'canvases/:id',
        element : <CanvasDetail />
      }
    ],
    errorElement : <ErrorPage />
  }
  
]);

 export default router;
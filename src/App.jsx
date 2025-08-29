import { BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./pages/Login";
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Appointments from "./pages/Appointments";
import Services from "./pages/Services";
import Specialists from "./pages/Specialists";  
import Rewards from "./pages/Rewards";
import Finance from "./pages/Finance";
import ScrollToTop from './layout/ScrollToTop'

function App() {


  return (
    <>
    <BrowserRouter>
    <ScrollToTop/>
      <Routes>
       <Route path="/" element={<Login/>}/>
       <Route path="/" element={<Layout/>}>
       <Route path ="dashboard" element={<Dashboard/>}/>
       <Route path ="users" element={<Users/>}/>
       <Route path ="appointments" element={<Appointments/>}/>
       <Route path ="services" element={<Services/>}/>
       <Route path ="specialists" element={<Specialists/>}/>
       <Route path ="rewards" element={<Rewards/>}/>
       <Route path ="finance" element={<Finance/>}/>
      </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

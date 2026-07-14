import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import './App.css';
import Registerpage from './component/Registerpage';
import { BrowserRouter, Routes , Route } from 'react-router-dom';
import Loginpage from './component/Loginpage';
import Dashboard from './component/Dashboard';
import AddUser from './component/AddUser';

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Loginpage />} />
        <Route path='/adduser' element={<AddUser />} />
        <Route path="/login" element={<Registerpage />}/> 
        <Route path = "/display" element={<Dashboard />} />
        
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

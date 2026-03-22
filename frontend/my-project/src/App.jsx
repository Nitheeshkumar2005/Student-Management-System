import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Login } from './Pages/Login';
import { Register } from './Pages/Register';
import { Dashboard } from './Pages/Dashboard';
import { Student } from './Pages/Student';
import { ProtectedRoutes } from './ProtectedRoutes'; 
import { Navbar } from './Components/Navbar';
import './App.css';

const AppLayout = () => {
  const location = useLocation();

  const hideNavbar = ["/", "/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={
          <ProtectedRoutes><Dashboard /></ProtectedRoutes>
        } />
        <Route path='/students' element={
          <ProtectedRoutes><Student /></ProtectedRoutes>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App;
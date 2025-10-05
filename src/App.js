import { Route, Routes } from 'react-router-dom';
import Header from "./Pages/header/Header";
import Dashboard from "./Pages/dashboard/Dashboard";
import PostUser from './Pages/employeeTCS/PostUser';
import User from './Pages/employeeTCS/User';
import NoMatch from "./Pages/noMatch/NoMatch";
import './App.css';
import UpdateUser from './Pages/employeeTCS/UpdateUser';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/emp" element={<PostUser />} />
        <Route path="/user" element={<User />}/>
        <Route path='/update/:id' element={<UpdateUser/>}/>
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}

export default App;

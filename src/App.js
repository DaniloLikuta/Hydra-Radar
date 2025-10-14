
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import './App.css';
import PanelLogin from './components/PanelLogin';
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";


function AppContent() {
    ///variable storage the actual page
    const actualPage = useLocation();

   const appClassName = (actualPage.pathname === '/')  ||(actualPage.pathname === '/register')   ? 'app-login-background': 'app-dashboard-background';

  return (
    <div className={`App ${appClassName}`}>
      <Routes>

        <Route path="/" element={<PanelLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />

      </Routes>
    </div>
  );
}
function App(){

  return (
    <Router>
    <div className="App">
      <AppContent/>

    </div>  
    </Router>
  );
}

export default App;

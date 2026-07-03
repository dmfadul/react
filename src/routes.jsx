import { createBrowserRouter, Navigate } from 'react-router-dom';
import Cadastro from './pages/Cadastro.jsx';
import Login from './pages/Login.jsx';
import Principal from './pages/Principal.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/cadastro',
    element: <Cadastro />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/principal',
    element: <Principal />,
  },
]);

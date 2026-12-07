import { Navigate, Outlet, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Tasks from './pages/Tasks.jsx'

// Header y footer se comparten; <Outlet /> es donde se dibuja cada página
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<Tasks />} />

        {/* Direcciones de la versión anterior, por si alguien las tiene guardadas */}
        <Route path="index.html" element={<Navigate to="/" replace />} />
        <Route path="pageTask.html" element={<Navigate to="/tasks" replace />} />
        <Route path="pageTask" element={<Navigate to="/tasks" replace />} />

        {/* Cualquier otra dirección vuelve al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

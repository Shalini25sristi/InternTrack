import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import SessionProvider from './context/SessionProvider'
import About from './pages/About'
import ApplicationDetails from './pages/ApplicationDetails'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Login from './pages/Login'
import MentorLogin from './pages/MentorLogin'
import NotFound from './pages/NotFound'
import Opportunities from './pages/Opportunities'
import Profile from './pages/Profile'
import StudentLogin from './pages/StudentLogin'

function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/applications/:id" element={<ApplicationDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login/student" element={<StudentLogin />} />
            <Route path="/login/mentor" element={<MentorLogin />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  )
}

export default App

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import SessionProvider from './context/SessionProvider'
import About from './pages/About'
import Account from './pages/Account'
import AddApplication from './pages/AddApplication'
import ApplicationDetails from './pages/ApplicationDetails'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Opportunities from './pages/Opportunities'
import Profile from './pages/Profile'

function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/add" element={<AddApplication />} />
            <Route path="/dashboard/applications/:id" element={<ApplicationDetails />} />
            <Route path="/about" element={<About />} />
            {['login', 'signup'].flatMap((action) => [
              <Route key={action} path={`/${action}`} element={<Navigate to={`/${action}/student`} replace />} />,
              ...['student', 'mentor'].map((role) => (
                <Route
                  key={`${action}-${role}`}
                  path={`/${action}/${role}`}
                  element={<Account key={`${action}-${role}`} action={action} role={role} />}
                />
              )),
            ])}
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

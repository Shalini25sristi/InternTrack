import { useNavigate } from 'react-router-dom'
import LoginForm from '../components/LoginForm'
import LoginLayout from '../components/LoginLayout'
import { useSession } from '../context/session'

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'institution', label: 'Institution', autoComplete: 'organization', hint: 'Your college or university' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'off' },
]

const abilities = [
  'Track applications from every website in one place',
  'Keep a resume version for each kind of role',
  'Choose a mentor and share applications with them',
  'Check your resume against a job description',
]

function StudentLogin() {
  const { logIn } = useSession()
  const navigate = useNavigate()

  function handleLogIn(details) {
    logIn({ ...details, role: 'student' })
    navigate('/dashboard')
  }

  return (
    <LoginLayout
      title="Student login"
      tone="student"
      intro="Log in to see your applications, resumes and mentor feedback."
      abilities={abilities}
      otherLogin={{ question: 'Are you a mentor?', label: 'Go to mentor login', to: '/login/mentor' }}
    >
      <LoginForm fields={fields} buttonLabel="Log in as a student" onLogIn={handleLogIn} />
    </LoginLayout>
  )
}

export default StudentLogin

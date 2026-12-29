import { useNavigate } from 'react-router-dom'
import LoginForm from '../components/LoginForm'
import LoginLayout from '../components/LoginLayout'
import { useSession } from '../context/session'

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'institution', label: 'Institution or company', autoComplete: 'organization', hint: 'Where you teach or work' },
  {
    name: 'mentorId',
    label: 'Mentor ID',
    autoComplete: 'off',
    hint: 'An admin will give you this after verifying you. For the demo, type any ID.',
  },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'off' },
]

const abilities = [
  'See the students who asked for your help',
  'Accept or decline each request',
  'Read the applications and resumes students share with you',
  'Send feedback before a student applies',
]

function MentorLogin() {
  const { logIn } = useSession()
  const navigate = useNavigate()

  function handleLogIn(details) {
    logIn({ ...details, role: 'mentor' })
    navigate('/profile')
  }

  return (
    <LoginLayout
      title="Mentor login"
      tone="mentor"
      intro="Log in to see student requests and the applications shared with you."
      abilities={abilities}
      otherLogin={{ question: 'Are you a student?', label: 'Go to student login', to: '/login/student' }}
    >
      <LoginForm fields={fields} buttonLabel="Log in as a mentor" onLogIn={handleLogIn} />
    </LoginLayout>
  )
}

export default MentorLogin

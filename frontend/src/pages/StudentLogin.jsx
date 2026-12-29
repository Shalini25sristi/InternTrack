import { Link } from 'react-router-dom'
import LoginForm from '../components/LoginForm'
import LoginLayout from '../components/LoginLayout'

const fields = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
]

const abilities = [
  'Track applications from every website in one place',
  'Keep a resume version for each kind of role',
  'Choose a mentor and share applications with them',
  'Check your resume against a job description',
]

function StudentLogin() {
  return (
    <LoginLayout
      title="Student login"
      tone="student"
      intro="Log in to see your applications, resumes and mentor feedback."
      abilities={abilities}
      otherLogin={{ question: 'Are you a mentor?', label: 'Go to mentor login', to: '/login/mentor' }}
    >
      <LoginForm
        fields={fields}
        buttonLabel="Log in as a student"
        notReadyMessage={
          <>
            Student accounts are not open yet, so nothing was sent or saved.{' '}
            <Link to="/dashboard" className="underline underline-offset-4">
              Open the sample dashboard
            </Link>
          </>
        }
      />
    </LoginLayout>
  )
}

export default StudentLogin

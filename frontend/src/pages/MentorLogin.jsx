import LoginForm from '../components/LoginForm'
import LoginLayout from '../components/LoginLayout'

const fields = [
  {
    name: 'mentorId',
    label: 'Mentor ID',
    type: 'text',
    autoComplete: 'off',
    hint: 'You will get this ID after an admin verifies your qualification.',
  },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
]

const abilities = [
  'See the students who asked for your help',
  'Accept or decline each request',
  'Read the applications and resumes students share with you',
  'Send feedback before a student applies',
]

function MentorLogin() {
  return (
    <LoginLayout
      title="Mentor login"
      tone="mentor"
      intro="Log in to see student requests and the applications shared with you."
      abilities={abilities}
      otherLogin={{ question: 'Are you a student?', label: 'Go to student login', to: '/login/student' }}
    >
      <LoginForm
        fields={fields}
        buttonLabel="Log in as a mentor"
        notReadyMessage="Mentor accounts are not open yet, so nothing was sent or saved."
      />
    </LoginLayout>
  )
}

export default MentorLogin

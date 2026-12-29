import Card from '../components/Card'
import PageHeader from '../components/PageHeader'

function Login() {
  return (
    <>
      <title>Log in | InternTrack</title>
      <PageHeader title="Log in">
        Choose your account type. Students and mentors have separate login pages.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight">I am a</h2>
        <div className="mt-8 grid max-w-4xl gap-x-8 gap-y-12 md:grid-cols-2">
          <Card
            title="Student"
            description="Track your applications, manage your resumes and choose a mentor."
            action={{ label: 'Log in as a student', to: '/login/student', isButton: true }}
          />
          <Card
            title="Mentor"
            description="See the students who asked for your help and review the applications they share."
            action={{ label: 'Log in as a mentor', to: '/login/mentor', isButton: true }}
          />
        </div>
      </section>
    </>
  )
}

export default Login

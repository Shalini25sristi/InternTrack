import Card from '../components/Card'
import PageHeader from '../components/PageHeader'

function Login() {
  return (
    <>
      <title>Log in | InternTrack</title>
      <PageHeader title="Log in">Students and mentors have separate login pages. Choose yours.</PageHeader>
      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          <Card
            title="Student"
            description="Track your applications, manage your resumes and choose a mentor."
            image="/images/resume.svg"
            action={{ label: 'Log in as a student', to: '/login/student', isButton: true }}
          />
          <Card
            title="Mentor"
            description="See the students who asked for your help and review the applications they share."
            image="/images/mentor.svg"
            action={{ label: 'Log in as a mentor', to: '/login/mentor', isButton: true }}
          />
        </div>
      </section>
    </>
  )
}

export default Login

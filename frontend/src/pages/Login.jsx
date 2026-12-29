import Card from '../components/Card'
import PageHeader from '../components/PageHeader'

function Login() {
  return (
    <>
      <title>Log in | InternTrack</title>
      <PageHeader title="Log in">
        Students and mentors will each have their own login. Accounts are not open yet, so this page is a preview.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight">Two ways to log in</h2>
        <div className="mt-8 grid max-w-4xl gap-x-8 gap-y-12 md:grid-cols-2">
          <Card title="Student" description="Track your applications, manage your resumes and choose a mentor." />
          <Card title="Mentor" description="See the students who asked for your help and review the applications they share." />
        </div>
      </section>
    </>
  )
}

export default Login

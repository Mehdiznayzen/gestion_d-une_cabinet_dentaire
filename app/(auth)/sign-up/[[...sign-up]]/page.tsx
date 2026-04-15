import { SignUp } from "@clerk/nextjs"

const SignUpPage = () => {
  return (
    <main
      className='min-h-screen flex items-center justify-center'
    >
      <SignUp />
    </main>
  )
}

export default SignUpPage
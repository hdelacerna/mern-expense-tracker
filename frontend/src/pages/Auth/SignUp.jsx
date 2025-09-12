import React, { useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/inputs/Input';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from '../../components/inputs/ProfilePhotoSelector';

const SignUp = () => {
  const [profilePic, setProfilePic] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();

    let profileImageUrl = ""

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!fullName) {
      setError("Please enter your name.");
      return;
    }
    if (!password) {
      setError("Please enter the password.");
      return;
    }
    setError("");
  }

  return (
    <AuthLayout>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
          <div className='h-3/4 md:h-full flex flex-col justify-center'>
            <h3 className='text-xl font-semibold text-black'>Create an Account</h3>
            <p className='text-xs text-slate-700 mt-[5px] mb-6'>
              Join us today by entering your details below
            </p>

            <form onSubmit={handleSignIn}>
              < ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
              <Input
                value={fullName}
                onChange={({ target }) => setFullName(target.value)}
                label="Full Name"
                placeholder="John Doe"
                type="text"
              />
              <Input
                value={email}
                onChange={({ target }) => setEmail(target.value)}
                label="Email Address"
                placeholder="john@doe.com"
                type="text"
              />
              <Input
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                label="Password"
                placeholder="Min 8 characters"
                type="password"
              />

              {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

              <button type='submit' className='btn-primary'>
                SIGN UP
              </button>

              <p className='text-[13px] text-slate-800 mt-3'>
                Already have an account?{" "}

                <Link className='font-medium text-primary underline' to={"/login"}>
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}

export default SignUp
import React from 'react'
import LoginForm from '../components/login/LoginForm';
import LoginSideImage from '../components/login/LoginSideImage';

function Login() {
  return (
    <div className='flex items-stretch justify-between p-0'>
      <LoginForm/>
      <LoginSideImage/>
      
    </div>
  )
}

export default Login

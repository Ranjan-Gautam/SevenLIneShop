import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoogleLogin } from '@react-oauth/google'

export const useLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    if (email && password) {
      navigate('/')
    }
  }

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: (response) => {
      console.log(response)
      navigate('/')
    },
    onError: () => console.log('Login failed'),
  })

  return {
    email, setEmail,
    password, setPassword,
    handleLogin,
    handleGoogleLogin, 
  }
}
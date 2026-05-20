import { useState } from 'react'

export const useNewsletterSection = () => {  
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  } 

  return { email, setEmail, subscribed, handleSubscribe } 
}
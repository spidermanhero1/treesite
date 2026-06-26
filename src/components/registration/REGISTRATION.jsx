import React, { useState } from 'react'

export default function REGISTRATION() {
  const [email, setEmail]=useState('')
  const [password, setPassword]=useState('')
  const [emailDirty, setEmailDirty]=useState('false')
  const [passwordDirty, setPasswordDirty]=useState('false')
  const [emailError, setEmailError]=useState("Can't be EMPTY email")
  const [passwordError, setPasswordError]=useState("Can't be EMPTY pass")

const blurHandler = (e) => {
  switch (e.target.name) {
    case 'email':
        setEmailDirty(true)
        break
    case 'password':
        setPasswordDirty(true)
        break    
  }
}

  return (
    <div>
        <form>
            <h1>
                REGISTRATION
            </h1>
            {(emailDirty && emailError) && <div style={{color:'red'}}>{emailError}</div>}
            <input onBlur={e => blurHandler(e)} name="email" type="text" placceholder="ENTER EMAIL..."/>
            {(passwordDirty && passwordError) && <div style={{color:'red'}}>{passwordError}</div>}            
            <input onBlur={e => blurHandler(e)} name="password" type="password" placeholder="ENTER PASSWORD..."/> 
            <button type='submit'>Registration</button>          
        </form>
    </div>
  )
}

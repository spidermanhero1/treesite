import React from 'react'

export default function REGISTRATION() {
  return (
    <div>
        <form>
            <h1>
                REGISTRATION
            </h1>
            <input name="email" type="text" placceholder="ENTER EMAIL..."/>
            <input name="password" type="password" placeholder="ENTER PASSWORD..."/> 
            <button type='submit'>Registration</button>          
        </form>
    </div>
  )
}

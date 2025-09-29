import React from 'react'

export default function SignUp() {
  return (
    <div className='h-screen'>
      <div className='flex flex-col gap-y-3 items-center text-center'>
        <h1><span>H</span>ive</h1>
        <p>where productivity meets community</p>
        <div className='p-5 px-6  rounded-xl shadow-2xl text-sm'>
            <h3 className='text-2xl text-orange-400'>join the Hive</h3>
            <p className='text-sm'>Create your account to get started</p>
                <div className='flex flex-row gap-x-5 mt-4 mb-10'>
                    <input className='border rounded-lg p-2 ps-3' type="text" placeholder='First name'/>
                    <input className='border rounded-lg p-2 ps-3' type="text" placeholder='Last name'/>
                </div>
                <div className='flex gap-y-10 flex-col'>
                    <input className='border rounded-lg p-2 ps-3' type="text" placeholder='Enter your email'/>
                    <input className='border rounded-lg p-2 ps-3' type="password" placeholder='Create password'/>
                    <input className='border rounded-lg p-2 ps-3' type="password" placeholder='Confirm password'/>
                </div>
                <button className='p-3 rounded-2xl ms-30 text-white bg-amber-400 mt-4 items-center border border-amber-400 flex flex-col'>Create Account</button>
                <button type="button" class="text-sm text-muted-foreground hover:text-hive-red transition-colors">Don't have an account? <span class="text-hive-red">Sign up</span></button>             
        </div>
      </div>
    </div>
  )
}
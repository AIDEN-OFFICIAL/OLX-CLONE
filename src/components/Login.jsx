import React from 'react'
import guitar from '../assets/guitar.png'
import google from '../assets/google.png'
import phone from '../assets/phone.png'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../firebase/firebase'
const Login = ({setLogin}) => {
    const googleSignin = async () => {
        try {
            await signInWithPopup(auth, googleProvider)
        } catch (error) {
            console.log(error.message)
        }
    }
  return (
<div className="relative z-10 " aria-labelledby="modal-title" role="dialog" aria-modal="true" onClick={() => setLogin(false)}>
  
  <div className="fixed inset-0 bg-zinc-500 transition-opacity" aria-hidden="true" ></div>

  <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
      <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:w-105 sm:max-w-lg"  onClick={(e) => e.stopPropagation()}>
        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
           <h1 className='font-semibold text-3xl cursor-pointer 'onClick={()=>setLogin(false)}>X</h1> 
          <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <div className="mt-1">
                <img src={guitar} alt="" className='w-23 h-23 ml-35' />
                <p className="text-base font-medium mt-5 text-center">Help us become one of the safest places<br/> to buy and sell</p>
              </div>
                <div className="flex border-2 rounded border-black items-center gap-2 mt-4 p-1 py-2 h-12 cursor-pointer">
                    <img src={phone} alt="" className=' w-6 h-5' />
                                      <h1 className='text-sm font-bold'>Login with Phone Number</h1> 
                </div>
                <div className="flex items-center gap-20 cursor-pointer mt-4 border rounded border-gray-400 h-12 hover:border-blue-600 hover:bg-blue-50 " onClick={()=>googleSignin()}>
                    <img src={google} alt="" className='w-5 h-5 ml-2' />
                                      <h1 className='text-sm font-medium'>Continue with Google</h1>
                                  </div>
                                  <h1 className='text-center mt-4 font-semibold'>OR</h1>
                                  <h1 className='text-center mt-4 font-bold underline cursor-pointer'>Login with Email</h1>
                                  <h1 className='text-center mt-28 text-xs '>All your personal details are safe with us.</h1>
                                  <h1 className='text-center mt-4 text-xs '>If you continue, you are accepting aiden's <span className='text-blue-600'> OLX Ierms and Conditions <br /> and Privacy Policy</span></h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}
export default Login;
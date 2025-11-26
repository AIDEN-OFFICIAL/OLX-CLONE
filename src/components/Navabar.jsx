import olx from '../assets/olx.png'
import search from '../assets/search.png'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import lens from '../assets/lens.png'
import arrow from '../assets/arrow.png'
import Login  from './Login'
import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../../firebase/firebase'

const Navabar = ({ setSearch }) => {
    const nav = useNavigate()
    const [user, setUser] = useState(null)
    const [loginShow, setLoginShow] = useState(false)   

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser)
        })
        return () => unsubscribe()
    }, [])
    const handleLogout = () => {
        signOut(auth)
          .then(() => {
            setUser(null)
          })
          toast.success('Logged out successfully!')    
          .catch((err) => {
            console.log(err)
          })
      }
  return (
      <>
          <div className="navbar w-full flex px-4 py-[10px] gap-4 items-center bg-gray-100 text-emerald-900 shadow-md">
          <img src={olx} alt="" className='w-12 h-7 ' />
          <div className="search flex border-2 border-spacing-1 w-68 h-12 gap-2 border-black  rounded items-center bg-white">
            <img src={lens} className="w-5 h-5  ml-2" />
              <input type="text" placeholder='Location' className=' outline-0 w-45  text-gray-600'/>
              <img src={arrow} alt="" className='arrow w-7 h-7 mt-1' />
          </div>
          <div className='flex h-12 border-2 border-black rounded items-center bg-white '>
              <input type="text" placeholder='Search for products, brands and more' className='ml-3 w-115 outline-0 text-gray-600 ' onChange={(e)=>setSearch(e.target.value)} />
              <img src={search} className="h-11 w-18" />
          </div>
          <div className="lang flex items-center gap-1 mb-1 cursor-pointer">
              <h1 className='font-bold text-sm'>ENGLISH</h1>
              <img src={arrow} alt="" className='h-7 w-7' />
          </div>
          <div className="love items-center text-3xl font-bold mb-1">♡</div>
              <div className="login items-center mb-1 ml-4">
                  {user ? <h1 className='font-bold underline underline-offset-5 hover:no-underline cursor-pointer' onClick={handleLogout}>Logout</h1> :
                        <h1  className='font-bold underline underline-offset-5 hover:no-underline cursor-pointer' onClick={()=>setLoginShow(!loginShow)}>Login </h1>
                    }
          </div>
              <div className="login items-center cursor-pointer mb-1 mx-2 shadow-xl  border-5 border-amber-400 rounded-full  w-28  justify-center px-4 "
                  onClick={() => {
                      if (user) {
                            nav('/sell')
                        } else {    
                            setLoginShow(true)
                        }   
                  }}>
              <h1 className='font-bold text-sm mb-1'> <span className='text-2xl'>+</span> SELL</h1>
          </div>
      </div>
          {loginShow && <Login setLogin={setLoginShow} />}
      </>
  )
}
export  default Navabar
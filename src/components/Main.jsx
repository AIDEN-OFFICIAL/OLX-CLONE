import React, { useEffect, useState } from 'react'
import Menubar from './MenuBar'
import Navabar from './Navabar'
import Home  from './Home'
import Footer from './Footer'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/firebase'

const Main = () => {
    const [prod, setProd] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const [menu, setMenu] = useState("")
    const getProducts = async () => { 
        setLoading(true)
        try {
            let data2 = []
            try {
                const res2 = await getDocs(collection(db, "products"))
                data2 = res2.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
            } catch (firestoreError) {
                console.warn("Could not fetch from Firestore (permissions or auth required):", firestoreError.message);
                // Silently continue with just fake-store API
            }
            
            const res = await fetch('https://fakestoreapi.com/products')
            const data = await res.json()
            console.log(data)
            const combinedData = [...data2, ...data]    
            setProd(combinedData)
            } catch (error) {
                console.log("Error fetching products:", error.message);   
            }
            setLoading(false)

    }
    useEffect(() => {
        getProducts()
    }, [])
    if (loading) {
        return(
            <div className='flex justify-center items-center h-screen'>
                <h1 className='text-3xl font-bold'>Loading...</h1>
            </div>
        )
    }
  return (
    <div>              
          <Navabar setSearch={setSearch} />
          <Menubar setMenu={setMenu} />
          <Home products={prod} search={search} menu={menu} />
          <Footer />
    </div>
  )
}
export default Main;
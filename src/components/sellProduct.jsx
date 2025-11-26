import React, { useState } from 'react'
import Navabar from './Navabar';
import { useProduct } from '../context/productContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { db } from '../../firebase/firebase';
import { collection, addDoc } from 'firebase/firestore';
import uploadImageToCloudinary from '../../cloudinary/imageUpload';
// import { cat } from '@cloudinary/url-gen/qualifiers/focusOn';


const SellProduct = () => {
    const nav=useNavigate()
    const {setProductData}= useProduct()
    const [selectedImage, setSelectedImage] = useState(null)
    const [productName, setName] = useState('')
    const [productDescription, setDescription] = useState('')
    const [productPrice, setPrice] = useState(1.00)
    const [productCategory, setCategory] = useState('no-category')
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
          try {
            const imageUrl = await uploadImageToCloudinary(file);
            setSelectedImage(imageUrl);
          } catch (error) {
            console.error("Error uploading image:", error);
            toast.error("Failed to upload image. Try again!");
          }
        }
      }
      
    // const [data, setData] = useState({})
    
    const handleSubmit = async (e) => {
        if (!selectedImage || !productName || !productDescription || !productPrice) {
            alert('Please fill all fields')
            return
        }
        e.preventDefault()
        const newData = {
            title: productName,
            image: selectedImage,
            category: productCategory,
            description: productDescription,
            price: productPrice
        }
        console.log(newData);
        try {
            await addDoc(collection(db, "products"), newData);
        
            setProductData(newData);
        
            toast.success('Product added successfully!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        
            setSelectedImage(null);
            setName('');
            setDescription('');
            setPrice(1.00);
            nav('/');
        
        } catch (error) {
            console.error("Error adding document: ", error);
            let errorMessage = "Failed to add product. Try again!";
            if (error.code === "permission-denied") {
                errorMessage = "Permission denied. Please check Firestore security rules or try logging in again.";
            }
            toast.error(errorMessage);
        }
    }

  return (
      <div className="sell">
      <div className="navbar w-full flex px-4 py-[10px] gap-4 items-center bg-gray-100 text-emerald-900 shadow-md justify-center">
          <h1 className='font-bold text-3xl  stroked-text stroke-slate-50'>POST YOUR PRODUCT</h1>
      </div>
          <div className="main">
                <div className="sell flex justify-between mr-10 ml-40 items-center p-4">
                  <div className="image-container flex my-4 border-2 border-gray-400 bg-gray-300 h-100 w-130 mr-10 justify-center items-center">
                      {selectedImage ? <img src={selectedImage} alt="Selected" className="w-crop h-fit object-cover" /> :
                      <h1 className='items-center font-medium text-gray-700 text-2xl'>Preview</h1>}
                      </div>
                      <form className="flex flex-col gap-4 w-1/3">
                        <input type="file" placeholder='' onChange={handleImageChange} className='border-2 border-gray-400 bg-gray-500  rounded-md p-2 outline-none' />
                        <input type="text" onChange={(e)=>setName(e.target.value)} placeholder='Product Name' className='border-2 border-gray-400 rounded-md p-2 outline-none' />
                        <input type="text" onChange={(e)=>setPrice(e.target.value)} placeholder='Product Price' className='border-2 border-gray-400 rounded-md p-2 outline-none' />
                        <input type="text" onChange={(e)=>setCategory(e.target.value)} placeholder='Product Category' className='border-2 border-gray-400 rounded-md p-2 outline-none' />
                        <input type="text" onChange={(e)=>setDescription(e.target.value)}  placeholder='Product Description' className='border-2 border-gray-400 rounded-md p-2 h-25 outline-none' />
                        <button type='submit' onClick={handleSubmit} className='bg-blue-500 text-white py-2 rounded-md cursor-pointer'>Submit</button>
                  </form>
                         <Link to={'/'}><h1 className="text-5xl absolute right-15 top-2 w-10 h-13 bg-red-500 px-2 cursor-pointer" ><span className="">X</span></h1></Link>
                  
                      <div className="image-container my-4  h-100 w-100 ml-30"></div>
                </div>
           </div>
      </div> 
  )
}
export default SellProduct;

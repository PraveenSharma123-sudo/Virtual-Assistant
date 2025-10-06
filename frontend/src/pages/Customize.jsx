import React, { useContext, useRef, useState } from 'react'
import Card from '../components/Card'
import pic1 from "../assets/AIimage2.jpeg"
import image2 from "../assets/Image2.jpg"
import image3 from "../assets/authBg.png"
import image4 from "../assets/Image3.png"
import image5 from "../assets/Image4.png"
import image6 from "../assets/Image5.jpeg"
import image7 from "../assets/Image6.jpeg"
import { RiImageAddLine } from "react-icons/ri";
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowRoundBack } from "react-icons/io";


const Customize = () => {
  const {serverUrl,userData, setUserData,backendImage, setBackendImage,frontendImage, setFrontendImage
        ,selectedImage, setSelectedImage} = useContext(userDataContext)
  
  const navigate =useNavigate()
  const inputImage =useRef()

  const handleImage =(e)=>{
    const file=e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[#030326] to-[#0000ff66]
    flex justify-center items-center flex-col p-[20px]'>
    <IoMdArrowRoundBack className='absolute top-[30px] left-[30px]
 text-white w-[25px] h-[25px]'onClick={()=>navigate("/")} />

      <h1 className='text-white text-[30px] text-center'> Select
      Your<span className=" text-blue-200" >Assistant Image</span> </h1>
      <div className='w-[50%] max-w-[60%] flex justify-center
      items-center flex-wrap gap-[20px]'>
      <Card image={pic1}/>
      <Card image={image2}/>
      <Card image={image3}/>
      <Card image={image4}/>
      <Card image={image5}/>
      <Card image={image6}/>
      <Card image={image7}/>
          <div className={`w-[170px] h-[140px] bg-[#030326] border-2
    border-[#0000ff66] rounded-2xl overflow-hidden
    hover:shadow-2xl hover:shadow-blue-950 cursor-pointer
    hover:border-4 hover:border-white ${selectedImage=="input"?"border-4 border-white shadow-blue-950 ":null}`}onClick={()=>{inputImage.current.click()
    setSelectedImage("input")
}}>
    
    {!frontendImage && <RiImageAddLine className='text-white
    w-[25px] h-[25px]' />}
    {frontendImage && <img src={frontendImage || ""} alt ="preview" className='w-full h-full object-cover'/>}
    </div>
      <input type="file" accept='image/*' ref={inputImage} hidden 
       onChange={handleImage}/>
      </div>
      {selectedImage && <button className='min-w-[150px] h-[60px] mt-[30px] text-black
    font-semibold bg-white rounded-full text-[19px]' onClick={()=>navigate("/customize2")}>Next</button> }
      
    </div>
  )
}

export default Customize
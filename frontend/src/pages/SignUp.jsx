// import React, { useContext, useState } from 'react'
// import bg from "../assets/authBg.png"
// import { IoEye } from "react-icons/io5";
// import { IoEyeOff } from "react-icons/io5";
// import{useNavigate} from "react-router-dom"
// import { userDataContext } from '../context/UserContext';
// import axios from "axios"

// function SignUp() {
// const [showPassword, setShowPassword] = useState(false)
// const {serverUrl,userData, setUserData}=useContext(userDataContext)
// const navigate =useNavigate()

// const [name,setName]=useState("")
// const [loading,setLoading]= useState("")
// const [email,setEmail]=useState("")
// const [password,setPassword]=useState("")

// const [err,setErr] = useState("")
  
// const handleSignUp = async(e)=>{
//   e.preventDefault()
//   setErr("")
//   setLoading(true)
//   try{
//     console.log({name,email,password})
//     let result = await axios.post(`https://virtualassistant-backend-7rl0.onrender.com/api/auth/signup`,{
//       name,email,password
//     },{withCredentials:true})
//     console.log("Server result",result)
//     setUserData(result.data)
//     setLoading(false)
//     navigate("/customize")

//   }catch(error){
//     console.log(error)
//     setUserData(null)
//     setLoading(false)
//     setErr(error.response.data.message)

//   }
// }

//   return (
//     <div className='w-full h-[100vh] bg-cover flex justify-center item-center' style={{backgroundImage:`url(${bg})`}}>
//     <form className='w-[70%] h-[500px] max-w-[400px] bg-[#00000069]
//     backdrop-blur shadow-lg shadow-black flex flex-col items-center px-[20px] ' onSubmit={handleSignUp}>
// <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Register to
//      <span className='text-blue-400'>virtual Assistant</span> 
//      </h1>
//     <input type="text" placeholder='Enter your name' className='w-full
//      h-[60px] outline-none border-2 border-white bg-transparent
//      text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full
//      text-[18px] mb-[20px]' onChange={(e)=>setName(e.target.value)} value={name}/>

//      <input type="text" placeholder='Email' className='w-full
//      h-[60px] outline-none border-2 border-white bg-transparent
//      text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full
//      text-[18px] mb-[20px]' onChange={(e)=>setEmail(e.target.value)} value={email}/>
    
//     <div className='w-full h-[60px]  border-2 border-white bg-transparent text-white rounded-full
//      text-[18px] relative'>

//      <input type={showPassword?"text":"password"} placeholder='password' className='w-full
//      h-full rounded-full outline-none bg-transparent
//      placeholder-gray-300 px-[20px] py-[10px]' onChange={(e)=>setPassword(e.target.value)} value={password}/>
//      {!showPassword && <IoEye className='absolute top-[20px] right-[20px] w-[25px] h-
//       [25px] text-[white] cursor-pointer' onClick={()=>setShowPassword(true)} />}

//       {showPassword && <IoEyeOff  className='absolute top-[20px] right-[20px] w-[25px] h-
//       [25px] text-[white] cursor-pointer' onClick={()=>setShowPassword(false)} />}

//     </div>
//     {err.length>0 && <p className='text-red-500'>
//      *{err}
//     </p>}
//     <button className='min-w-[150px] h-[60px] mt-[30px] text-black
//     font-semibold bg-white rounded-full text-[19px]' disabled={loading}>
//     {loading?"Loading...":"Sign Up"}
//     </button>

//     <p className='text-[white] text-[18px] cursor-pointer'>Already Have an account?
//     <span className='text-blue-400' onClick={()=>navigate("/signin")}>Sign In</span></p>
//     </form>
//     </div>
//   )
// }

// export default SignUp

import React, { useContext, useState } from "react";
import bg from "../assets/authBg.png";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import axios from "axios";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false); // boolean
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      // prefer serverUrl if provided, otherwise fallback to your render url
      const base = "https://virtualassistant-backend-7rl0.onrender.com";
      const payload = { name, email, password };

      console.log("Signup payload:", payload);

      const result = await axios.post(${base}/api/auth/signup, payload, {
        withCredentials: true,
      });

      console.log("Server result", result.data);

      // backend sometimes returns user inside .user or returns user object directly
      const returnedUser = result.data?.user ?? result.data;
      setUserData(returnedUser);
      setLoading(false);

      // navigate to customize after signup
      navigate("/customize");
    } catch (error) {
      // console.error("Signup error:", error);
      setUserData(null);
      setLoading(false);

      // safer error extraction
      const message =
        error?.response?.data?.message || error?.message || "Signup failed";
      setErr(message);
    }
  };

  return (
    <div
      className="w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ backgroundImage: url(${bg}) }}
    >
      <form
        className="w-[70%] h-[500px] max-w-[400px] bg-[#00000069] backdrop-blur shadow-lg shadow-black flex flex-col items-center px-[20px] py-[24px]"
        onSubmit={handleSignUp}
      >
        <h1 className="text-white text-[30px] font-semibold mb-[30px]">
          Register to <span className="text-blue-400">virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px] mb-[20px]"
          onChange={(e) => setName(e.target.value)}
          value={name}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px] mb-[20px]"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />

        <div className="w-full h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px] relative mb-[8px]">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            className="w-full h-full rounded-full outline-none bg-transparent placeholder-gray-300 px-[20px] py-[10px]"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
            minLength={6}
          />
          {!showPassword && (
            <IoEye
              className="absolute top-[18px] right-[18px] w-[25px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowPassword(true)}
              aria-label="show password"
            />
          )}
          {showPassword && (
            <IoEyeOff
              className="absolute top-[18px] right-[18px] w-[25px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowPassword(false)}
              aria-label="hide password"
            />
          )}
        </div>

        {err && (
          <p className="text-red-500 mb-[10px]">
            *{err}
          </p>
        )}

        <button
          type="submit"
          className="min-w-[150px] h-[60px] mt-[10px] text-black font-semibold bg-white rounded-full text-[19px] disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>

        <p className="text-white text-[18px] mt-[16px]">
          Already have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;


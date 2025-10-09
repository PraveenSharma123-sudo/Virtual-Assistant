import express from "express"
import dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import userRouter from "./routes/user.routes.js"
import geminiResponse from "./gemini.js"
import User from "./models/user.model.js"


const app=express()
app.use(cors({
    origin:"https://virtualassistant-a040.onrender.com",
    credentials:true
}))
const port=process.env.PORT || 5000
app.use(express.json())
app.use(cookieParser())
// app.use("/api/auth",authRouter)
app.post("/api/auth/signup", async (req, res) => {
   const { name, email, password } = req.body;
   res.send( {name,email,passsword})
  // try {
  //   const { name, email, password } = req.body;

  //   // Check if email exists
  //   const existEmail = await User.findOne({ email });
  //   if (existEmail) {
  //     return res.status(400).json({ message: "Email already exists!" });
  //   }

  //   // Validate password
  //   if (password.length < 6) {
  //     return res
  //       .status(400)
  //       .json({ message: "Password must be at least 6 characters!" });
  //   }

  //   // Hash password
  //   const hashedPassword = await bcrypt.hash(password, 10);

  //   // Create user
  //   const user = await User.create({
  //     name,
  //     email,
  //     password: hashedPassword,
  //   });

  //   // Generate token
  //   const token = genToken(user._id);

  //   // Send cookie
  //   res.cookie("token", token, {
  //     httpOnly: true,
  //     maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  //     sameSite: "None",
  //     secure: true,
  //   });

  //   return res.status(201).json({
  //     message: "User registered successfully!",
  //     user,
  //   });
  // } catch (error) {
    
  //   return res.status(500).json({ message: "Signup error:" });
  // }
});
app.use("/api/user",userRouter)


app.listen(port,()=>{
    connectDb()
    console.log("server started")
})


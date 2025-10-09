import mongoose from "mongoose"

const connectDb=async ()=>{
    try {
        await mongoose.connect(`${process.env.DB_URL}`)
        mongoose.connection.on('connected', ()=>console.log("Database Connected"))
        console.log("db connected")
    } catch (error) {
        console.log(error)
    }
}

export default connectDb

import mongoose from "mongoose"

const connectDb=async ()=>{
    try {
        await mongoose.connect("mongodb+srv://pkpravensh_db_user:5d1qFKjVbrjuDn5q@cluster0.itqwkew.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        mongoose.connection.on('connected', ()=>console.log("Database Connected"))
        console.log("db connected")
    } catch (error) {
        console.log(error)
    }
}

export default connectDb
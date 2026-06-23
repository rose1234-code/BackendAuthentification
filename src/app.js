const {connect}=require('../configs/database.config')
const authRoute=require('./routes/auth.route')


// const dotenv=require('dotenv')
// dotenv.config()

const start=async( PORT, DATABASE_URL)=>{
    try{
        if(!PORT) throw Error('please put PORT in .en file')
        if(!DATABASE_URL) throw Error('please put DATABASE_URL in .en file')
        
        const isConnect= await connect(DATABASE_URL)
        if(!isConnect) throw Error('DATABASE_URL connect eror , ')
        
        const app=express()
        app.use(express.json())
        app.use('/api/v1/auth' , authRoute)
        app.listen(PORT, ()=>{
            console.log('this server running on port http://localhost:' + PORT)
        })


    }catch(error){
        console.error(error?.message ?? error)
        process.exit()
    }
}

const express = require('express')


module.exports={start}
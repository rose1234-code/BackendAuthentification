const  mongoose= require('mongoose')

const connect = async (url)=>{
    try{
        if(!url){
            throw new Error('please enter data base url')
        }

        await mongoose.connect(url)

        return true
    }catch(error){
        console.error("DataBase Error" , error)
        return false
    }
}

module.exports={connect}
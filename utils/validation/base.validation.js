const Joi=require('joi')

const BaseVerify= (data , validation)=>{
    try{
        const schema =Joi.object(validation)
        const {error ,value}=schema.validate(data)

        if(error){
            return{
                error:true,
                value:value,
                data:error
            }
        }

        return{
            error:false,
            value:value,
        }
    } catch(err){
        return {
            error:true,
            data : err
        }
    }
}

module.exports={BaseVerify}
const {Router} = require('express')
const  {register, login}=require('../controllers/auth.controller')
const authValidation = require('../../utils/validation/auth.validation')

const router= Router()
// /api/v1/auth/register
router.post("/register" , authValidation.register, register)
// /api/v1/auth/login

router.post("/login" , authValidation.login, login)


module.exports=router
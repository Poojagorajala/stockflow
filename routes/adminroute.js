const express=require('express');
const router=express.Router();
const users=require('../controllers/admincontroller');

router.get('/signup',(req,res)=>{
 res.render('signup')
})

router.post('/signup',users.signupform);

router.get('/login',(req,res)=>{
    res.render('login')
});

router.post('/login',users.loginform);

router.get('/home',users.loginform);

router.get('/logout',users.logout);

module.exports=router;


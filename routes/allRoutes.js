const express = require('express')
const studentController = require('../controllers/studentController')
const adminController = require('../controllers/adminController')
const adminMiddleware = require("../middlewares/adminMiddlware")

const router = new express.Router()
//register
router.post('/register',adminController.registerController)
//login
router.post('/login',adminController.loginController)

//addstudent
router.post('/add',adminMiddleware,studentController.addStudentController)
//get all student
router.get('/all-students',adminMiddleware,studentController.getAllStudentDetailsController)
//get one student
router.get('/one-student/:id',adminMiddleware,studentController.getOneStudentDetalisController)
//update
router.put('/add/:id',adminMiddleware,studentController.updateStudentController)
//delete 
router.delete('/delete/:id',adminMiddleware,studentController.deleteStudentController)
module.exports = router



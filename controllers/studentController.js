const students= require('../model/studentModel')

exports.addStudentController = async(req,res)=>{
    console.log('inside add Student Controller');
    console.log(req.body);
    const {studentname,age,course,email} = req.body
    //check email is in db
    const existingStudent = await students.findOne({email})
    if(existingStudent){
        res.status(409).json("Student already Present")

    }else{
        const newStudent = await students.create({
            studentname,age,course,email
        })
        res.status(201).json({
            "success" :true,
            "message" :"student added successfully",
           "data":{newStudent}
        })
    }
    
    
}
exports.getAllStudentDetailsController = async (req,res)=>{
    console.log("Inside getAllStudent Controller");
    const allStudents= await students.find()
    res.status(200).json({
            "success" :true,
            "message" :"All student get  successfully",
           "data":allStudents
        })
    
}
exports.getOneStudentDetalisController = async (req,res)=>{
    console.log("Inside getoneStudentcontroller");
    const{id} = req.params
    const{studentname,age,course,email} = req.body
    const getStudent = await students.findById({_id:id})
     res.status(200).json({
            "success" :true,
            "message" :"student details get successfully",
            "data":getStudent
        })

}

exports.updateStudentController = async(req,res)=>{
    console.log("Inside student edit controller");
    const{id} = req.params
    const{studentname,age,course,email} = req.body
    const updateStudent = await students.findByIdAndUpdate({_id:id},{
        studentname,age,course,email
    },{new:true}) 
    res.status(201).json({
            "success" :true,
            "message" :"student details updated successfully",
            "data":updateStudent
        })

    
}
exports.deleteStudentController = async(req,res)=>{
    console.log("Inside student edit controller");
    const{id} = req.params
    const deletedStudent = await students.findByIdAndDelete({_id:id}) 
    res.status(200).json({
            "success" :true,
            "message" :"student details deleted successfully",
            "data":deletedStudent
        })

    
}

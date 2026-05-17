const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    studentname:{
        type: String,
        required: true
    },
    age:{
        type: String,
        required: true
    },

    course:{
        type:String,
        required:true
    },
    email:{
        type: String,
        required: true
    }
})

const students = mongoose.model("students",studentSchema)
module.exports = students
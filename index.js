const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))

app.set("view engine", "ejs")
app.set("views", __dirname + "/views")

mongoose.connect(process.env.DATABASE_PATH)
    .then(()=>{
        console.log("Connected to MongoDB");
        app.listen(process.env.PORT, ()=>{
            console.log("Server is running on port 3000");
        });
    }).catch((err)=>{
        console.log("Error connecting to MongoDB:", err);
    });

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
})

const Student = mongoose.model("Student", studentSchema)


app.get("/", (req, res)=>{
    res.sendFile(__dirname + "/views/index.html");
})


app.get("/test", (req, res)=>{
    res.sendFile(__dirname + "/views/test.html");
})



app.post("/add-student", (req, res) =>{
    const {name, age, email} = req.body
    const student = new Student({name, age, email})
    student.save()
    res.send("<h1>student saved successfully</h1>")
})


app.get("/students", async(req, res)=>{
    const students = await Student.find().sort({age: 1});
    res.render("students.ejs",{students})
})


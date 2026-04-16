
import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.post("/api/login",(req,res)=>{
 const {username,password}=req.body;
 if(username==="admin" && password==="1234"){
   res.json({success:true});
 }else{
   res.json({success:false});
 }
});

app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req,file,cb)=>cb(null, Date.now()+"-"+file.originalname)
});
const upload = multer({ storage });

const Student = mongoose.model("Student", new mongoose.Schema({
  name:String,
  age:String,
  phone:String,
  gender:String,
  school:String,
  createdAt:{type:Date,default:Date.now}
}));

app.get("/api/students", async (req,res)=>{
  const data = await Student.find().sort({createdAt:-1});
  res.json(data);
});

app.post("/api/students", upload.single("photo"), async (req,res)=>{
  const s = new Student(req.body);
  await s.save();
  res.json(s);
});

app.use(express.static(path.join(__dirname, "public")));
app.get("*",(req,res)=>{
  res.sendFile(path.join(__dirname,"public/index.html"));
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000));

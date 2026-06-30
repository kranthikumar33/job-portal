import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.routes.js";
import companyRoute from "./routes/company.routes.js"; 
import jobRoute from "./routes/job.routes.js";
import applicationRoute from "./routes/application.routes.js";


const app=express();



//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

const corsOptions={
  origin: [
    'http://localhost:5173',      // local dev frontend
    process.env.CLIENT_URL,       // deployed frontend (set this in Render's env vars)
  ].filter(Boolean),
  credentials:true,
}

app.use(cors(corsOptions));

const PORT=process.env.PORT || 5001

//apis
app.use("/api/users",userRoute);
app.use("/api/company",companyRoute);
app.use("/api/job",jobRoute);
app.use("/api/application",applicationRoute);

app.listen(PORT,()=>{
  connectDB();
  console.log(`server is running on port ${PORT}`);
});
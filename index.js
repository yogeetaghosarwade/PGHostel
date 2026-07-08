import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import path from 'path';
import UserRouter from './routes/UserRouter.js';
import AdminRouter from './routes/AdminRouter.js';
import PropertyRouter from './routes/PropertyRouter.js';
import BookingRouter from './routes/BookingRouter.js';
import ContactRouter from './routes/ContactRouter.js';



const app = express();
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 2000;
const URL = process.env.MONGOURL;

mongoose.connect(URL).then(() => {
  console.log("DB connected successfully");
  app.listen(PORT, () => {
    console.log("Server is running on Port: " + PORT);
  });
}).catch(error => console.log(error));

app.use('/api/users', UserRouter);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use('/api/admin', AdminRouter);
app.use('/api/property', PropertyRouter);
app.use('/api/bookings', BookingRouter);
app.use('/api/contact', ContactRouter);
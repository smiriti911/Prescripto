import express from 'express'
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"
import doctorRoutes from "./routes/doctor.routes.js"
import reviewRoutes from "./routes/review.routes.js"
const app= express();

import bookingRoutes from './routes/booking.routes.js';

//cors options
const corsOptions ={
  origin:"http://localhost:5173", 
  credentials:true,            
}


// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors(corsOptions));




//routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes );
app.use('/doctors', doctorRoutes );
app.use('/reviews', reviewRoutes );

app.use("/bookings", bookingRoutes);

app.get('/', (req, res)=>{
  res.send('hello world')
});

export default app;
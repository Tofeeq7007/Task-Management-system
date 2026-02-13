declare global {
  namespace Express{
    export interface Request{
      userId:string;
    }
  }
}

// import "./cron/testCron";
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectToDatabase from './db';
import { FRONTEND_URL, MONGODB_URI } from './config';
import userRouter from './routes/user.routes';
import { connectPassport } from './utils/provider';
import workSpacerRouter from './routes/workspace.routes';
import errorMiddleware from './middleware/error';
import taskRouter from './routes/tasks.route';
import assignmentRouter from './routes/assignment.routes';
import "./cron/taskReminder.cron";

console.log("MongoDB URI:", MONGODB_URI);
connectToDatabase();
const app = express();
connectPassport();
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
  
}))
app.use(express.json());
app.use(cookieParser());

app.use("/api/tasks",taskRouter);
app.use("/api/v1",userRouter);
app.use("/api/workspaces", workSpacerRouter)
app.use("/api/assignments", assignmentRouter);
app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.use(errorMiddleware);
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
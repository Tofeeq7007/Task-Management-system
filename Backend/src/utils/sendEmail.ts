import nodemailer from "nodemailer";
import { MY_Email, MY_Password } from "../config";
console.log("Email:", MY_Email);
console.log("Password:", MY_Password);

console.log("Email:", MY_Email);
console.log("Password:", MY_Password);

export const sendTaskAssignedEmail = async(email:string, taskTitle:string,assignedBy:string)=>{
    const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: MY_Email,
        pass: MY_Password,
    },
    });   
    try{
        const info = await transporter.sendMail({
            from:`"Task Manager" <${MY_Email}>`,
            to:email,
            subject:"New Task Assigned",
            text:`You have been assigned a new task: ${taskTitle}`,
            html:`
            <h3>New Task Assigned</h3>
            <p><strong>${taskTitle}</strong></p>
            <p>Assigned by Admin</p>
            <p>Please login to your dashboard.</p>`
        });

        console.log("Email sent:", info.messageId);
        console.log("Email sent:", info.response);

    }
    catch(err){
        console.log("Error while sending email",err);
    }
}
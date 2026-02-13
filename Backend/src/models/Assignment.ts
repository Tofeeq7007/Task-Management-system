import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
    task:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Task",
        required:true,
        index:true
    },
    assignedTo:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
    },
    assignedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:String,
        enum:["pending","in-progress","completed"],
        default:"pending",
    }
},
    {timestamps:true}
);
// assignmentSchema.index({assignedTo:1, status:1});
const AssignmentModel = mongoose.model("Assignment", assignmentSchema);
export default AssignmentModel;
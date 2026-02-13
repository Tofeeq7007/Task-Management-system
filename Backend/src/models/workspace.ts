import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    admin:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
    },
    members:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
    }],
},
    {timestamps:true}
);

workspaceSchema.index({admin:1})
workspaceSchema.index({members:1})

const WorkspaceModel = mongoose.model("Workspace", workspaceSchema);
export default WorkspaceModel;
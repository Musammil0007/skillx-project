import mongoose from "mongoose";
const roadmapSchema=new mongoose.Schema({
    link:{
        type:String,
        required:true,
    }
},{
    timestamps:true,
})
export default mongoose.model("Roadmap",roadmapSchema)
import {mongoose,Schema} from "mongoose";
const todoSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    completed:{
        type:Boolean,
        default:false,
    },
});

const todo=mongoose.model('todo',todoSchema);
export default todo;
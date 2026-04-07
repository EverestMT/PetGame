import mongoose from "mongoose";

const PetSchema = new mongoose.Schema({
    name:{
        type: String,
        required:true
    },
    hunger:{
        type: Number,
        default:50
    },
    energy:{
        type: Number,
        default:100
    },
    fatigue:{
        type: Number,
        default:0
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

export default mongoose.model("Pet", PetSchema)
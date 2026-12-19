import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
    number: {
        type: Number,
        required: true,
        unique: true
    },
    state: {
        type: String,
        enum: ["waiting", "in progress", "finished"],
        default: "waiting",
        required: true
    },
    id_user_assignee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    id_user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    date_created: {
        type: Date,
        default: Date.now,
        immutable: true
    }
})

export const Ticket = mongoose.model("Ticket", ticketSchema)

// ticket (
//     number, 
//     state[waiting, in progress, finished], 
//     id_user_assignee
//     id_user
//     date_created
// )
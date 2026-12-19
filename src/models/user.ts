import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    keycloak_id: {
        type: String,
        required: true,
        unique: true,
        immutable: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true
    },
    date_created: {
        type: Date,
        default: Date.now,
        immutable: true
    }
})

export const User = mongoose.model('User', userSchema);
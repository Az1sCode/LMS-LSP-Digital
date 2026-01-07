import mongoose, { mongo } from "mongoose";

const transactionModel = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    price: {
        type: Number,
        reuquired: true
    },
    status: {
        type: String,
        enum: ['pending', 'success', 'fail'],
        default: 'pending'
    }
}, {
    timestamps: true
})

export default mongoose.model('Transaction', transactionModel)
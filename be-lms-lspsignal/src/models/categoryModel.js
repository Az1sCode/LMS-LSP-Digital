import mongoose from "mongoose"
// const { require } = required("zod/mini");

const categoryModel = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    courses: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course"
        }
    ]
}, {
    timestamps: true
})

export default mongoose.model('Category', categoryModel)
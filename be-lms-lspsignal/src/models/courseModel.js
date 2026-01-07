import mongoose from "mongoose";
import { required } from "zod/mini";
import userModel from "./userModel.js";
import categoryModel from "./categoryModel.js";
import courseDetailModel from "./courseDetailModel.js";

const courseModel = mongoose.Schema({
    name: {type: String, required: true},
    thumbnail: {type: String, required: true},
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    tagline: {type: String, required: true},
    description: {type: String, required: true},
    asesors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    asesis: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    details: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CourseDetail"
        }
    ]
})

courseModel.post("findOneAndDelete", async (doc) => {
    if (doc) {
        await categoryModel.findByIdAndUpdate(doc.category, {
            $pull: {
                courses: doc._id
            }
        })

        await courseDetailModel.deleteMany({
            course: doc._id
        })

        doc.asesor?.map(async (std) => {
            await userModel.findByIdAndUpdate(std._id, {
                $pull: {
                    courses: doc._id
                }
            })
        })
    }
})

export default mongoose.model("Course", courseModel)
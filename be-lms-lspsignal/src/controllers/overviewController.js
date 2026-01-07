import courseModel from "../models/courseModel.js"
import userModel from "../models/userModel.js"

export const getOverviews = async (req, res) => {
    try {
        const totalCourses = await courseModel.find({
            manager: req.user._id
        }).countDocuments()

        const courses = await courseModel.find({
            manager: req.user._id
        })

        const totalAsesi = await courses.reduce(
            (acc, curr) => acc + curr.asesis.length,
            0
        )

        const coursesVideos = await courseModel.find({
            manager: req.user._id
        }).populate({
            path: "details",
            select: "name type",
            match: {
                type: "video"
            }
        })

        const totalVideos = coursesVideos.reduce(
            (acc, curr) => acc + curr.details.length,
            0
        )

        const coursesTexts = await courseModel.find({
            manager: req.user._id
        }).populate({
            path: "details",
            select: "name type",
            match: {
                type: "text"
            }
        })

        const totalTexts = coursesTexts.reduce(
            (acc, curr) => acc + curr.details.length,
            0
        )

        const coursesList = await courseModel.find({
            manager: req.user?._id
        })
        .select('name thumbnail')
        .populate({
            path: 'category',
            select: 'name -_id'
        })
        .populate({
            path: 'asesis',
            select: 'name'
        })

        const imageUrl = process.env.APP_URL + '/uploads/courses/'

        const responseCourse = coursesList.map((item) => {
            return {
                ...item.toObject(),
                thumbnail_url: imageUrl + item.thumbnail
            }
        })

        const asesis = await userModel.find({
            role: 'asesi',
            manager: req.user._id
        }).select('name courses photo')

        const photoUrl = process.env.APP_URL + '/uploads/asesis/'

        const responseAsesis = asesis.map((item) => {
            return {
                ...item.toObject(),
                photo_url: photoUrl + item.photo
            }
        })

        return res.json({
            message: "Get Overview success",
            data: {
                totalCourses,
                totalAsesi,
                totalVideos,
                totalTexts,
                courses: responseCourse,
                asesis: responseAsesis
            }
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        })
        
    }
}
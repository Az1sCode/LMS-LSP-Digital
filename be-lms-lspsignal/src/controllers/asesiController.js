import path from "path";
import courseModel from "../models/courseModel.js";
import userModel from "../models/userModel.js";
import { mutateAsesiSchema, mutateCourseSchema } from "../utils/schema.js";
import bcrypt from "bcryptjs";
import fs from 'fs'


export const getAsesi = async (req, res) => {
    try {
        const asesis = await userModel.find({
            role: 'asesi',
            manager: req.user._id
        }).select('name courses photo')

        const photoUrl = process.env.APP_URL + '/uploads/asesis/'

        const response = asesis.map((item) => {
            return {
                ...item.toObject(),
                photo_url: photoUrl + item.photo
            }
        })

        return res.json({
            message: "Get Asesi Success",
            data: response
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const getAsesiById = async (req, res) => {
    try {
        const {id} = req.params

        const asesis = await userModel.findById(id).select('name email')

        return res.json({
            message: "Get detail asesi success",
            data: asesis
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const postAsesi = async (req, res) => {
    try {
        const body = req.body
        
        const parse = mutateAsesiSchema.safeParse(body)

        if (!parse.success) {
            const errorMessages = parse.error.issues.map((err) => err.message)

            if (req?.file?.path && fs.existsSync(req?.file?.path)) {
                fs.unlinkSync(req?.file?.path)
            }

            return res.status(500).json({
                message: 'Error Validation',
                data: null,
                errores : errorMessages
            })
        }

        const hashPassword = bcrypt.hashSync(body.password, 12)

        const asesi = new userModel({
            name: parse.data.name,
            email: parse.data.email,
            password: hashPassword,
            photo: req.file?.filename,
            manager: req.user?._id,
            role: 'asesi'
        })

        await asesi.save()

        return res.json({
            message: "Create Asesi success"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const updateAsesi = async (req, res) => {
    try {
        const {id} = req.params
        const body = req.body
        
        const parse = mutateAsesiSchema.partial({
            password: true
        }).safeParse(body)

        if (!parse.success) {
            const errorMessages = parse.error.issues.map((err) => err.message)

            if (req?.file?.path && fs.existsSync(req?.file?.path)) {
                fs.unlinkSync(req?.file?.path)
            }

            return res.status(500).json({
                message: 'Error Validation',
                data: null,
                errores : errorMessages
            })
        }

        const asesi = await userModel.findById(id)

        const hashPassword = parse.data?.password ? bcrypt.hashSync(body.password, 12) : asesi.password

        await userModel.findByIdAndUpdate(id, {
            name: parse.data.name,
            email: parse.data.email,
            password: hashPassword,
            photo: req?.file ? req.file?.filename : asesi.photo,
        })

        return res.json({
            message: "Update Asesi success"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const deleteAsesi = async (req, res) => {
    try {
        const {id} = req.params

        const asesi = await userModel.findById(id)

        await courseModel.findOneAndUpdate({
            asesis: id
        }, {
            $pull : {
                asesis: id
            }
        })

        const dirname = path.resolve()
        
        const filePath = path.join(dirname, "public/uploads/asesis", asesi.photo)

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }

        await userModel.findByIdAndDelete(id)

        return res.json({
            message: 'Delete Student success'
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}
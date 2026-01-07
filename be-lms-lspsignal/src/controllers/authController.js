import bcrypt from "bcryptjs";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import { id } from "zod/locales";

export const signUpAction= async (req, res) => {
    try {
        const body = req.body;

        const hashPassword = bcrypt.hashSync(body.password, 12);

        const user = new userModel({
            name: body.name,
            email: body.email,
            photo: 'default.png',
            password: hashPassword,
            role: 'manager'
        })

        await user.save()

        return res.json({
            message: "Payment Success",
            data: {
                mindtrans_payment_url: 'https://google/png'
            }
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: 'Internal Server Error'
        })
    }
}

export const signInAction = async (req,res) => {
    try {
        const body = req.body

        const existingUser = await userModel.findOne()
        .where("email")
        .equals(body.email)

        if (!existingUser) {
            return res.status(400).json({
                message: "User not found"
            })
        }

        const comparePassword = bcrypt.compareSync(
            body.password,
            existingUser.password
        )

        if (!comparePassword) {
            return res.status(400).json({
                message: "Email / Password incorrect"
            })
        }

        // const isValidUser = await userModel.findOne({
        //     user: existingUser._id,
        //     status: "success"
        // })

        // if (existingUser.role !== "student" & !isValidUser) {
        //     return res.status(400).json({
        //         message: "User not verified"
        //     })
        // }

        const token = jwt.sign(
            {
                data: {
                    id: existingUser._id.toString()
                }
            },
            process.env.SECRET_KEY_TOKEN,
            {expiresIn: '1 days'}
        )

        return res.json({
            message: "User Logged In Success",
            data: {
                name: existingUser.name,
                email: existingUser.email,
                token,
                role: existingUser.role
            }
        })
    } catch (error) {
        if (error) {
            return res.status(500).json({
                message: "Internal Server Error"
            })
        }
    }
}
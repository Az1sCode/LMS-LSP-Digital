import { ZodError } from "zod"

export const validateRequest = (schema) => async (req, res, next) => {
    try {
        // const validateBody = await schema.parseAsync(req.body)
        // req.body = validateBody
        schema.parse(req.body)
        next()
    } catch (error) {
        if (error instanceof ZodError) {
            const errorMessages = error.issues.map((err => err.message))

            return res.status(400).json({error: "Invalid Request", details: errorMessages})
        }

        res.status(500).json({error: "Internal Server"})
    }
}
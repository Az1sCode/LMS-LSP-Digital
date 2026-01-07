import z from "zod"

export const signUpSchema = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(5)
})

export const signInSchema = signUpSchema.omit({name: true})

export const createCourseSchema = z.object({
    name: z.string().min(5),
    categoryId: z.string().min(5, {message: 'Please Select a Category'}),
    tagline: z.string().min(5),
    description: z.string().min(10),
    thumbnail: z.any().refine((file) => file?.name, {message: 'Thumbnail is required'})
})

export const updateCourseSchema = createCourseSchema.partial({
    thumbnail: true
})

export const mutateContentSchema = z.object({
    title: z.string().min(5),
    type: z.string().min(3, {message: 'Type is Required'}),
    youtubeId: z.string().optional(),
    text: z.string().optional(),
})
.superRefine((val, ctx) => {

    const parseVideoId = z.string().min(4).safeParse(val.youtubeId);
    const parseText = z.string().min(4).safeParse(val.text);

    if (val.type === "video") {

        if (!parseVideoId.success) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Youtube ID is Required",
                path: ['youtubeId']
            })
        }

    }

    if (val.type === "text") {

        if (!parseText.success) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Content Text is Required",
                path: ['text']
            })   
        }
        
    }
})

export const createAsesiSchema = z.object({
    name: z.string().min(5),
    email: z.email(),
    password: z.string().min(5),
    photo: z.any().refine((file) => file?.name, {message: 'Photo is required'})
})

export const updateAsesiSchema = createAsesiSchema.omit({
    password: true,
    photo: true
})

export const addAsesiCourseSchema = z.object({
    asesiId: z.string().min(5)
})
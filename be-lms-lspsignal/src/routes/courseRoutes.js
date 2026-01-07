import express from 'express'
import { deleteAsesiByCourse, deleteContentCourse, deleteCourse, getAsesisByCourseId, getCategories, getCourses, getCoursesById, getDetailContent, postAsesiByCourse, postContentCourse, postCourse, updateContentCourse, updateCourse } from '../controllers/courseController.js'
import multer from 'multer'
import { fileStorageCourse } from '../utils/multer.js'
import { fileFilter } from '../utils/multer.js'
import { verifyToken } from '../middlewares/verifyToken.js'
import { validateRequest } from '../middlewares/validateRequest.js'
import { addAsesiCourseSchema, mutateContentSchema } from '../utils/schema.js'

const courseRoutes = express.Router()

const upload = multer({
    storage: fileStorageCourse,
    fileFilter
})

courseRoutes.get('/courses', verifyToken, getCourses)
courseRoutes.get('/categories', verifyToken, getCategories)
courseRoutes.get('/courses/:id', verifyToken, getCoursesById)
courseRoutes.post('/courses', verifyToken ,upload.single('thumbnail'), postCourse)
courseRoutes.put('/courses/:id', verifyToken ,upload.single('thumbnail'), updateCourse)
courseRoutes.delete('/courses/:id', verifyToken, deleteCourse)

courseRoutes.post('/courses/contents', verifyToken, validateRequest(mutateContentSchema), postContentCourse)
courseRoutes.put('/courses/contents/:id', verifyToken, validateRequest(mutateContentSchema), updateContentCourse)
courseRoutes.delete('/courses/contents/:id', verifyToken, deleteContentCourse)
courseRoutes.get('/courses/contents/:id', verifyToken, getDetailContent)

courseRoutes.get('/courses/asesis/:id', verifyToken, getAsesisByCourseId)
courseRoutes.post('/courses/asesis/:id', verifyToken, validateRequest(addAsesiCourseSchema), postAsesiByCourse)
courseRoutes.put('/courses/asesis/:id', verifyToken, validateRequest(addAsesiCourseSchema), deleteAsesiByCourse)


export default courseRoutes
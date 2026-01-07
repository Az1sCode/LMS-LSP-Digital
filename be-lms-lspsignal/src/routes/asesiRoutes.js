import express from "express"
import { deleteAsesi, getAsesi, getAsesiById, postAsesi, updateAsesi} from "../controllers/asesiController.js"
import { verifyToken } from '../middlewares/verifyToken.js'
import multer from "multer"
import { fileStorage, fileFilter } from "../utils/multer.js"

const asesiRoutes = express.Router()

const upload = multer({
    storage: fileStorage('asesis'),
    fileFilter
})

asesiRoutes.get('/asesis', verifyToken, getAsesi)
asesiRoutes.get('/asesis/:id', verifyToken, getAsesiById)
asesiRoutes.post('/asesis', verifyToken, upload.single('avatar'), postAsesi)
asesiRoutes.put('/asesis/:id', verifyToken, upload.single('avatar'), updateAsesi)
asesiRoutes.delete('/asesis/:id', verifyToken, deleteAsesi)

export default asesiRoutes
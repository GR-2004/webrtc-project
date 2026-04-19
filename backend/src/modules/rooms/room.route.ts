import { Router } from 'express'
import roomController from './room.controller'
import { validate } from '../../middleware/validate.middleware'
import roomValidation from './room.validation'
import { authMiddleware } from '../../middleware/auth.middleware'

const router = Router()

router
    .post('/', authMiddleware, validate(roomValidation.createRoom), roomController.createRoom)
    .get('/', authMiddleware, validate(roomValidation.getRooms), roomController.getAllRooms)

router
    .get('/:id', authMiddleware, validate(roomValidation.getRoom), roomController.getRoom)
    .patch('/:id', authMiddleware, validate(roomValidation.updateRoom), roomController.updateRoom)
    .delete('/:id', authMiddleware, validate(roomValidation.deleteRoom), roomController.deleteRoom)

export default router
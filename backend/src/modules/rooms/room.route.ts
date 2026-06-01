import { Router } from 'express'
import roomController from './room.controller'
import roomParticipantsRouter from '../roomParticipants/roomParticipants.route'
import { validate } from '../../middleware/validate.middleware'
import roomValidation from './room.validation'
import { authMiddleware } from '../../middleware/auth.middleware'

const router = Router()

router
    .post('/', authMiddleware, validate(roomValidation.createRoom), roomController.create)
    .get('/', authMiddleware, validate(roomValidation.getRooms), roomController.getAll)

router.use('/:id', roomParticipantsRouter)

router
    .get('/:id', authMiddleware, validate(roomValidation.getRoom), roomController.getOne)
    .patch('/:id', authMiddleware, validate(roomValidation.updateRoom), roomController.updateOne)
    .delete('/:id', authMiddleware, validate(roomValidation.deleteRoom), roomController.deleteOne)

export default router
import { useNavigate } from 'react-router-dom'
import RoomForm from '../../components/ui/RoomForm'

const CreateRoom = () => {
  const navigate = useNavigate()

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='mx-auto w-full max-w-2xl'>
          <RoomForm
            mode='create'
            open
            variant='page'
            onClose={() => navigate('/rooms')}
            onSuccess={(room) => navigate(`/rooms/${room.id}`)}
          />
        </div>
      </div>
    </div>
  )
}

export default CreateRoom

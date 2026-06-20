import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getShowById } from '../api/movieApi'
import { Button } from '@mui/material'
import { useDispatch } from 'react-redux'
import { addFavorite } from '../redux/favoritesSlice'

function SingleMovie() {
  const { id } = useParams()
  const [singleData, setSingleData] = useState({})
  const dispatch = useDispatch()

  useEffect(() => {   
    getShowById(id).then(res => setSingleData(res))
  }, [id])

  return (
    <div className='min-h-screen bg-[#0b0e14] text-white p-6 md:p-12'>
      <div className='max-w-6xl mx-auto bg-[#161b22] border border-[#2d3748] rounded-3xl p-8 shadow-2xl overflow-hidden'>
        
        <h2 className='text-4xl md:text-5xl font-black mb-8 text-[#00d4ff]'>
          {singleData.name}
        </h2>

        <div className='flex flex-col md:flex-row gap-10'>
          <div className='w-full md:w-1/3'>
            <img src={singleData.image?.original || singleData.image?.medium} alt={singleData.name} 
              className='w-full rounded-2xl shadow-lg border border-[#2d3748] hover:scale-[1.02] transition-transform duration-500' />
          </div>
          <div className='w-full md:w-2/3 space-y-6'>
            <div className='text-gray-300 leading-relaxed text-lg' dangerouslySetInnerHTML={{__html: singleData.summary || ''}} />
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm'>
              <p><strong className='text-[#00d4ff]'>Rating:</strong> {singleData.rating?.average || 'N/A'}</p>
              <p><strong className='text-[#00d4ff]'>Genres:</strong> {singleData.genres?.join(', ')}</p>
              <p><strong className='text-[#00d4ff]'>Language:</strong> {singleData.language}</p>
              <p><strong className='text-[#00d4ff]'>Status:</strong> {singleData.status}</p>
              <p><strong className='text-[#00d4ff]'>Premiered:</strong> {singleData.premiered}</p>
            </div>
            <div className='flex gap-4 pt-6'>
              <Button onClick={() => dispatch(addFavorite(singleData))} variant='contained'className="!bg-[#00d4ff] !text-black !font-bold !px-8 !py-3 !rounded-lg hover:!bg-[#00a3cc]">
                Add to Favorites
              </Button>
              <Button component={Link} to={singleData.officialSite || '#'} target='_blank' variant='outlined'
                className="!border-[#00d4ff] !text-[#00d4ff] !font-bold !px-8 !py-3 !rounded-lg hover:!bg-[#00d4ff]/10">Official Site
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleMovie
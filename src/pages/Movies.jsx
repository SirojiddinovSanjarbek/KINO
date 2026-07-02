import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchAllShows, searchShows } from '../api/movieApi'
import CustomCard from '../components/CustomCard'
import { TextField, Button } from '@mui/material'

export default function Movies() {
  const [query, setQuery] = useState('')
  const { data: allShows, isLoading, error } = useQuery({ queryKey: ['movies-all'], queryFn: searchAllShows })

  const { data: searchResults } = useQuery({
    queryKey: ['movies-search', query],
    queryFn: () => searchShows(query),
    enabled: !!query,
  })

  // Kod o'zgarishsiz qoldi, barchasini olish uchun slice olib tashlandi
  const list = (query ? (searchResults || []) : (allShows || []))

  // return qavslari to'g'rilandi
  if (isLoading) return (
    <div className='min-h-screen flex items-center justify-center text-[#00d4ff] font-bold bg-[#0b0e14]'>
      Loading...
    </div>
  )
  
  if (error) return (
    <div className='min-h-screen flex items-center justify-center text-red-500 font-bold bg-[#0b0e14]'>
      Error loading...
    </div>
  )

  return (
    <div className='min-h-screen bg-[#0b0e14] p-3 sm:p-4 md:p-5'>
      <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 mb-8 sm:mb-10 bg-[#161b22] p-3 sm:p-4 rounded-xl border border-[#2d3748] shadow-lg max-w-4xl mx-auto'>
        <TextField size='small' value={query} onChange={e => setQuery(e.target.value)} placeholder='Qidirish uchun yozing, masalan: Teen Wolf' variant="outlined"className="flex-grow text-white"
          sx={{'& .MuiOutlinedInput-root': {color: 'white','& fieldset': { borderColor: '#2d3748' },'&:hover fieldset': { borderColor: '#00d4ff' },'&.Mui-focused fieldset': { borderColor: '#00d4ff' },},'& .MuiInputBase-input::placeholder': { color: '#718096' }}}/>
        <Button variant='contained' className="!bg-[#00d4ff] hover:!bg-[#00a3cc] !text-black !font-bold !px-6 !rounded-lg !shadow-none">
          Qidirish
        </Button>
        <Button onClick={() => setQuery('')} variant='outlined' className="!border-[#2d3748] !text-[#718096] hover:!border-[#00d4ff] hover:!text-[#00d4ff] !rounded-lg" >
          Tozalash
        </Button>
      </div>
      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6'>
        {list.map(item => (
          <div key={item.id} className="transition-transform duration-300 hover:-translate-y-2">
            <CustomCard item={item}/>
          </div>
        ))}
      </div>
    </div>
  )
}
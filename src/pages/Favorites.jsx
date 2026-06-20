import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite } from '../redux/favoritesSlice';
import { Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Favorites() {
  const items = useSelector(s => s.favorites.items);
  const dispatch = useDispatch();

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-center text-[#718096] font-medium text-lg bg-[#0b0e14]">
        Hali sevimli filmalringiz yo'q. Sevimli filmlarni qo'shish uchun <br/> 'Movies sahifasiga o'ting va sevimli filmani qoshing.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0e14] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-black mb-10 text-white tracking-tight">Sevimli <span className="text-[#00d4ff]">filmlaringiz</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{items.map(item => (
            <div  key={item.id}  className="group bg-[#161b22] border border-[#2d3748] p-5 rounded-2xl transition-all duration-300 hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.15)]">
              <div className="overflow-hidden rounded-xl mb-5">
                <img src={item.image?.medium || item.image?.original} alt={item.name} className="w-full h-25 object-cover group-hover:scale-105 transition-transform duration-500"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-6 truncate px-1">{item.name}</h3>
              <Button onClick={() => dispatch(removeFavorite(item.id))} variant="outlined" startIcon={<DeleteIcon />}fullWidthsx={{ borderRadius: '12px',textTransform: 'none',fontSize: '15px',fontWeight: 700,padding: '10px',color: '#ff4d4f',borderColor: '#4a2022',transition: 'all 0.3s ease','&:hover': {backgroundColor: '#ff4d4f',color: '#ffffff',borderColor: '#ff4d4f',}}}>O'chirish</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
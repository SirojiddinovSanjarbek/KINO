import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useNavigate } from 'react-router-dom';

export default function CustomCard({ item }) {
  const navigate = useNavigate();

  const title = item?.title || item?.name || "No title";
  const image = item?.image?.medium || item?.image?.original || "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <Card className="group" sx={{maxWidth: '100%', width: '100%', borderRadius: 3, overflow: 'hidden', transition: 'all 0.4s ease', cursor: 'pointer', bgcolor: '#161b22', color: '#ffffff', border: '1px solid #2d3748', '&:hover': {transform: 'translateY(-10px)', boxShadow: '0 10px 30px rgba(0, 212, 255, 0.2)', borderColor: '#00d4ff'}}}>
      <div onClick={() => navigate(`/movies/${item.id}`)} className="relative w-full h-[200px] sm:h-[250px] md:h-[310px] overflow-hidden">
        <CardMedia component="img" alt={title} image={image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
      </div>
        <CardContent sx={{ padding: { xs: 1.5, sm: 2, md: 2.5 } }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem' } }}>
              {title}
            </Typography>
            <Typography variant="body2"
              sx={{height: { xs: 30, sm: 35, md: 40 }, opacity: 0.7, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontSize: { xs: '0.75rem', sm: '0.875rem' }}}>
              {item?.overview? item.overview: item?.rating?.average? `Rating: ${item.rating.average}`: "Reyting mavjud emas"}
            </Typography>
            <Typography variant="caption"
              sx={{ display: 'block', mt: 1, fontWeight: 700, color: '#00d4ff', fontSize: { xs: '0.65rem', sm: '0.75rem' } }}>
                  Genres: {item?.genres?.join(", ") || "Noma'lum"}
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', mt: 1, fontWeight: 700, color: '#00d4ff', fontSize: { xs: '0.65rem', sm: '0.75rem' } }}>
              Premiered: {item?.premiered || "Noma'lum"}      
            </Typography>
        </CardContent>
        <CardActions sx={{padding: { xs: 1, sm: 1.2, md: 1.5 }, justifyContent: 'space-between', bgcolor: '#0d1117', gap: 0.5}}>
          <Button sx={{ color: '#ff4d4f', minWidth: 'auto', padding: { xs: '4px 8px', sm: '8px' }, '&:hover': { bgcolor: 'rgba(255, 77, 79, 0.1)' } }}>
            <FavoriteBorderIcon sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />
          </Button>
          <Button sx={{ color: '#52c41a', minWidth: 'auto', padding: { xs: '4px 8px', sm: '8px' }, '&:hover': { bgcolor: 'rgba(82, 196, 26, 0.1)' } }}>
            <SaveAltIcon sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />
          </Button>
          <Button onClick={() => navigate(`/movies/${item.id}`)} sx={{ color: '#ffffff', minWidth: 'auto', padding: { xs: '4px 8px', sm: '8px' }, '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' } }}>
            <MoreHorizIcon sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />
          </Button>
        </CardActions>
    </Card>
  );
}
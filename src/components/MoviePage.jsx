import React, { useEffect, useState } from 'react';
import { useAxios } from '../hooks/useAxios';
import { API_KEY } from '../hooks/useEnv';
import CustomCard from '../components/CustomCard';
import { Pagination } from '@mui/material';

function MoviePage({ URL }) {
  const [product, setProduct] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);

  useEffect(() => {
    useAxios().get(`/movie/${URL}?language=en-US&page=${page}&api_key=${API_KEY}`)
      .then(res => {
        setProduct(res.data.results);
        setTotalPage(res.data.total_pages);
      });
  }, [page, URL]);

  return (
    <div className='min-h-screen bg-[#0b0e14] p-3 sm:p-4 md:p-5'>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
        {product.map(item => (
          <div key={item.id} className="transition-transform duration-300 hover:-translate-y-2">
            <CustomCard item={item} />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center mt-8 sm:mt-10 md:mt-12 p-3 sm:p-4 md:p-5 overflow-x-auto">
        <Pagination 
          count={totalPage} 
          page={page}
          onChange={(event, value) => setPage(value)} 
          size={{ xs: 'small', sm: 'medium', md: 'large' }}
          sx={{'& .MuiPaginationItem-root': { color: '#ffffff', borderColor: '#2d3748', '&.Mui-selected': { bgcolor: '#00d4ff', color: '#000', fontWeight: 'bold', '&:hover': { bgcolor: '#00a3cc' }},
              '&:hover': { bgcolor: '#161b22', borderColor: '#00d4ff' }
            }
          }}/>
      </div>
    </div>
  );
}

export default MoviePage;
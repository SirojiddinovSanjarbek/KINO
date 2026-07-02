import * as React from 'react';
import useDebounce from '../hooks/useDebounce';
import { searchShows } from '../api/movieApi';
import { useNavigate } from 'react-router-dom';
import { Autocomplete } from '@mui/joy';
import SearchIcon from '@mui/icons-material/Search';

export default function CustomSearch() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = React.useState("");
  const [searchData, setSearchData] = React.useState([]);
  
  const searchValue = useDebounce(searchInput, 500);

  React.useEffect(() => {
    let mounted = true;
    if (searchValue) {
      searchShows(searchValue).then(list => {
        if (!mounted) return;
        setSearchData(list.map(item => ({ label: item.name, id: item.id })));
      });
    } else {
      setSearchData([]);
    }
    return () => { mounted = false };
  }, [searchValue]);

  return (
    <Autocomplete placeholder="Filmlar qidirish..." options={searchData} onInputChange={(e, value) => setSearchInput(value)} onChange={(e, value) => value && navigate(`/movies/${value.id}`)} startDecorator={<SearchIcon sx={{ color: '#718096' }} />}
      sx={{width: { xs: '100%', sm: 300 }, maxWidth: '100%', bgcolor: '#0b0e14', borderColor: '#2d3748', color: 'white', borderRadius: '12px', '&:hover': { borderColor: '#00d4ff' }, '&:focus-within': { borderColor: '#00d4ff', boxShadow: '0 0 10px rgba(0, 212, 255, 0.2)' }, '& .MuiAutocomplete-input': { color: 'white' }, '& .MuiAutocomplete-placeholder': { color: '#718096' } }}
      slotProps={{listbox: {sx: {bgcolor: '#161b22', color: 'white', border: '1px solid #2d3748', '& .MuiAutocomplete-option[aria-selected="true"]': { bgcolor: '#00d4ff', color: 'black' }, '& .MuiAutocomplete-option:hover': { bgcolor: '#2d3748' }
          }
        }
      }}/>
  );
}
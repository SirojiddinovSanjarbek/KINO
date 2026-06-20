import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Movies from '../pages/Movies'
import SingleMovie from '../pages/SingleMovie'
import Favorites from '../pages/Favorites'
import NotFound from '../pages/NotFound'

function CustomRoutes(){
    return (
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/movies' element={<Movies/>} />
            <Route path='/movies/:id' element={<SingleMovie/>} />
            <Route path='/favorites' element={<Favorites/>} />
            <Route path='*' element={<NotFound/>} />
        </Routes>
    )
}

export default CustomRoutes

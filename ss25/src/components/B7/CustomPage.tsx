import React from 'react'
import CustomLink from './CustomLink'
import HomePage from './HomePage'
import NotFound from '../B5/NotFound'
import { Route, Routes } from 'react-router-dom'

export default function Ex07() {
  return (
    <div>
      <CustomLink/>
      <Routes>
        <Route path='/home-page' element={<HomePage/>}/>
        <Route path='/not-found' element={<NotFound/>}/>
      </Routes>
    </div>
  )
}
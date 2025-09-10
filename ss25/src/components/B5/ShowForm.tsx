import React from 'react'
import { Route, Routes } from 'react-router-dom'
import NotFound from './NotFound.tsx'

function ShowForm() {
  return (
    <div>
        <Routes>
          <Route path='*' element={<NotFound />} />
        </Routes>
        <h1>Show Form</h1>
    </div>
  )
}

export default ShowForm

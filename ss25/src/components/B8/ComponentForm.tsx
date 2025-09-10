import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ListUser from '../B8/ListUser'
import UserDetail from '../B8/UserDetail'

export default function Ex08() {
    return (
        <Routes>
            <Route path='/' element={<ListUser />} />
            <Route path='/detail/:id' element={<UserDetail />} />
        </Routes>
    )
}
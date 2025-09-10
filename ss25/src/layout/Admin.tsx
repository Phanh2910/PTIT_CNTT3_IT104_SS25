import React from 'react'
import { NavLink,Outlet } from 'react-router-dom'

export default function Admin() {
  return (
    <div>
      Trang admin
      <br />
      <NavLink to={"/admin/user"}>Quản lí ng dùng</NavLink>
      <br />
      <NavLink to={"/admin/product"}>Quản lí sản phẩm</NavLink>
      <br />
      <NavLink to={"/admin/bills"}>Quản lí đơn hàng</NavLink>
      <br />
      <NavLink to={"/admin/order"}>Quản lí đơn hàng</NavLink>
      <Outlet></Outlet>
    </div>
  )
}

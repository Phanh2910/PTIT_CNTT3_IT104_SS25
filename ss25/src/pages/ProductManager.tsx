import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const data =[
  {
    id: 1,
    name: "IP11",
    price: 100
  },
  {
    id: 2,
    name: "IP12",
    price: 200
  },
  {
    id: 3,
    name: "IP13",
    price: 300
  }
]
export default function ProductManager() {
  const [products, setProducts] = useState<any>(data)
  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const navigate = useNavigate();
  const handleClick = (id: any) => {
    navigate(`/admin/products/${id}`);
  }
  return (
    <div>
      <h1>Product Manager</h1>
      <table>
        <thead>
          <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
        </thead>
        <tbody>
          {
            products.map((item: any) => {
              return (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td><button onClick={() => handleClick(item.id)}>Xem chi tiết</button></td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

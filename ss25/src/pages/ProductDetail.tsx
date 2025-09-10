import React, { use } from 'react'
import { useParams } from 'react-router-dom';

export default function ProductDetail() {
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
    const zzz = useParams();
    console.log(zzz);
    const result = data.find(item => item.id === Number(zzz.id));
  return (
    <div>
      <h1>Product Detail</h1>
      {result ? (
        <div>
          <h2>{result.name}</h2>
          <p>Price: {result.price}</p>
        </div>
      ) : (
        <p>Product not found</p>
      )}
    </div>
  )
}

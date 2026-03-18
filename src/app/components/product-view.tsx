"use client";

import axios from "axios";
import { useParams } from "next/navigation";


export default async function ProductView () {
  const params = useParams();

  const res = await axios.get(`https://fakestoreapi.com/products/${params.id}`);
  const product = res.data;
  return (
    <div>
      <div>
        <img src={product.image} alt={product.title} />

        <h1>{product.title}</h1>
        <p>{product.category}</p>
        <p>{product.description}</p>
        <p>${product.price}</p>
      </div>
    </div>
  );
}

import axios from "axios";
// import { useParams } from "next/navigation";

export default async function Page({params}) {
    // const params = useParams;
    const p=await params
console.log(p) 
    const res = await axios.get(`https://fakestoreapi.com/products/${p.id}`);
    const product = res.data;
    console.log("product",product)
    return (
        <div>
            <div>
                <img src={product.image} alt={product.title} />
            </div>

            <h1>
                {product.title}
            </h1>
            <p>{product.category}</p>
            <p>{product.description}</p>
            <p>${product.price}</p>
        </div>
    )
}
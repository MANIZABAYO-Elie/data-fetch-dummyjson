import { useEffect, useState } from "react";
import axios from "axios";

export interface Product {
  id: number;
  title: string;
  price: number;
  description:string;
  category:string;
  
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true); // start as true


  useEffect(()=>{
    // fetching data

    const fetchedData =   async()=>{

 
    try {
      setLoading(true)
      const response = await  axios.get("https://dummyjson.com/products");
      setProducts(response.data.products)
       
    } catch (error) {
       console.error("error fetching data:",error)
    }finally{
      setLoading(false)
    }
  }
  fetchedData();
  },[])
  
  if(loading) return <h1>Loading.....</h1>
  return(
    <div className="p-7">
       <h1 className="text-2xl font-bold">Products</h1>
       <ul>
        { products.map((p)=>(
          <li key={p.id}>
           <p>{p.title}</p>
           <p>{p.description}</p>
          <p>{p.price}</p>
          <p>{p.category}</p>
          </li>
        ))

        }
       </ul>

    </div>
  )
}
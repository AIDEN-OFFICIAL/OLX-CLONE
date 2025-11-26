import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = ({ products, search ,menu}) => {
    const [debouncedSearch, setDebouncedSearch] = useState(search);
    useEffect(() => {
        const handler = setTimeout(() => {
          setDebouncedSearch(search?search:menu);
        }, 500); 
    
        return () => clearTimeout(handler);
      }, [search,menu]);

  return (
      <div className="grid grid-cols-4 gap-4 p-4 ">
          {products && products.filter((product)=>product?.title.toLowerCase()?.includes(debouncedSearch)).map((product) => {
              return <Link to='/details' state={{data:product}} key={product.id}>
                  
             <div className="products border-[0.5px] border-gray-300 border-spacing-1 rounded p-2 ml-3 mt-3" key={product.id}>
              <img src={product?.image} alt="" className="w-50 h-48 ml-8" />
              <h1 className="font-bold text-xl">${product?.price}</h1>
              <h1 className="line-clamp-1">{product?.title}</h1>
              <h1>{product?.category}</h1>

            </div>
             </Link> 
             
          })}
    </div>
  )
}

export default Home;
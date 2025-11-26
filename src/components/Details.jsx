import { useLocation,Link } from "react-router-dom"

const Details = () => {
    const location = useLocation()
  return (
      <div className="flex justify-center items-center p-4">
          <img src={location?.state?.data.image} alt="" className="w-120 " />  
          <div className="">
              <h1 className="font-bold text-3xl">${location?.state?.data?.price}</h1>
              <h1 className="mt-5"><span className="font-semibold ">Category : </span>{location?.state?.data.category }</h1>
              <h1 className="mt-5"><span className="font-semibold ">Title : </span>{location?.state?.data.title }</h1>
              <h1 className="mt-5"><span className="font-semibold ">Description : </span>{location?.state?.data.description }</h1>
          </div>
          <Link to={'/'}><h1 className="text-5xl absolute right-15 top-5 w-10 h-13 bg-red-500 px-2 cursor-pointer" ><span className="">X</span></h1></Link>
      </div>
  )
}

export default Details
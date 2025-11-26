
const Menubar= ({setMenu}) => {
  return (
    <div className="flex items-center justify-center gap-4  p-2 text-sm shadow-sm h-10  ">
        <h1 onClick={()=>setMenu('shirt')}  className="hover:text-emerald-600 cursor-pointer">Shirt</h1>
        <h1 onClick={()=>setMenu('jacket')} className="hover:text-emerald-600 cursor-pointer">Jacket</h1>
        <h1 onClick={()=>setMenu('gold')} className="hover:text-emerald-600 cursor-pointer">Jwellery</h1>
        <h1  onClick={()=>setMenu('inch')} className="hover:text-emerald-600 cursor-pointer">For Sale: Houses & Apartments
        </h1>
        <h1 onClick={()=>setMenu('')} className="hover:text-emerald-600 cursor-pointer">For Sale: Houses & Apartments
        </h1>
        <h1 onClick={()=>setMenu('ssd')} className="hover:text-emerald-600 cursor-pointer">Electronics
        </h1>
        <h1 onClick={()=>setMenu('')} className="hover:text-emerald-600 cursor-pointer">Commercial & Other Vehicles
        </h1>
        <h1 onClick={()=>setMenu('')} className="hover:text-emerald-600 cursor-pointer">For Rent: Houses & Apartments
        </h1>
    </div>
  )
}
export default Menubar

import { FaBars, FaPlus } from 'react-icons/fa6'
import {images} from '../assets/assets'
import { useEffect, useState } from 'react'

const Navbar = () => {

    const [showMobileMenu, setShowMobileMenu] = useState(false);
    useEffect(()=>{
        if(showMobileMenu){
            document.body.style.overflow = 'hidden'
        } else{
            document.body.style.overflow = 'auto'
        }
        return(()=>{
            document.body.style.overflow = 'auto'
        })
    }, [showMobileMenu])

  return (
    <div className="absolute top-0 left-0 w-full">
        <div className='container mx-auto py-4 px-6 md:px-20 lg:px-32 flex items-center justify-between bg-transparent'>
            <img src={images.nexus2} alt="" className='w-13'/>
            <ul className='hidden md:flex gap-6 text-white'>
                <li><a href="#Home" className='cursor-pointer hover:text-gray-400'>Home</a></li>
                <li><a href="#About" className='cursor-pointer hover:text-gray-400'>About</a></li>
                <li><a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a></li>
                <li><a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a></li>
            </ul>
            <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign Up</button>
            <FaBars className='text-3xl font-bold text-white md:hidden' onClick={()=>setShowMobileMenu(true)}/>
            {/* --------Mobile Menu---------- */}
            <div className={`md:hidden ${showMobileMenu? 'fixed w-full' : 'absolute h-0 w-0'} bg-white top-0 bottom-o right-0 overflow-hidden transition-all`}>
                <FaPlus onClick={()=>setShowMobileMenu(false)} className='text-2xl text-black/80 absolute right-2 top-2 transform rotate-45 cursor-pointer'/>
                <ul className='flex flex-col items-center gap-2 mt-5 text-lg font-medium'>
                    <li><a onClick={()=>setShowMobileMenu(false)} href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a></li>
                    <li><a onClick={()=>setShowMobileMenu(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a></li>
                    <li><a onClick={()=>setShowMobileMenu(false)} href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects</a></li>
                    <li><a onClick={()=>setShowMobileMenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a></li>
                </ul>
            </div>
        </div>
    </div>
  )
}
export default Navbar
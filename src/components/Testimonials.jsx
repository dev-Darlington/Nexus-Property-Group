import { testimonialsData } from "../assets/assets"
import { FaStar } from "react-icons/fa6"
import { motion } from "motion/react"

const Testimonials = () => {
  return (
    <motion.div initial={{opacity: 0, x: 200}} whileInView={{opacity: 1, x: 0, transition: {duration: 1.5}}} viewport={{once: true}} className="container mx-auto py-10 lg:px-32 w-full overflow-hidden" id="Testimonials">
        <h1 className="text-2xl sm:text-4xl mb-2 font-bold text-center">Customer <span className="font-light underline decoration-1 underline-offset-4">Testimonials</span></h1>
        <p className="text-gray-500 mx-auto max-w-80 text-center mb-8">Real Stories From Those Who Found Home With Us</p>
        <div className="flex flex-wrap justify-center gap-8">
            {testimonialsData.map((item)=>{
                return(
                <div key={item.id} className="max-w-[340px] py-12 px-8 shadow-xl text-center">
                    <img src={item.image} alt={item.alt} className="w-20 h-20 mx-auto mb-4 rounded-full"/>
                    <h2 className="text-xl text-gray-700 font-medium">{item.name}</h2>
                    <p className="text-gray-500 text-sm">{item.title}</p>
                    <div className="flex justify-center gap-1 text-gray-500 pt-5 mb-5">
                        {Array.from({length: item.rating}, ()=>(
                            <FaStar key={item.id} className="text-yellow-400"/>
                        ))}
                    </div>
                    <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
                )
            })}
        </div>
    </motion.div>
  )
}
export default Testimonials
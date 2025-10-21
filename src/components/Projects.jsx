import { FaAngleLeft, FaAngleRight } from "react-icons/fa6"
import { projectsData } from "../assets/assets"
import { useEffect, useState } from "react"
import { easeIn, motion } from "motion/react"

const Projects = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(1);
    const nextProject = () => {
        setCurrentIndex((prev) => prev + 1 % projectsData.length)
    }
    const previousProject = () => {
        setCurrentIndex((prev) => prev === 0? projectsData.length - 1 : prev - 1)
    }
    useEffect(()=>{
        const updateCardsToShow = () => {
            if(window.innerWidth >= 1024){
                setCardsToShow(projectsData.length)
            } else {
                setCardsToShow(1)
            }
        }
        updateCardsToShow();
        window.addEventListener('resize', updateCardsToShow);
        window.removeEventListener('resize', updateCardsToShow);
    }, [])
  return (
    <motion.div initial={{opacity: 0, x: -200}} transition={{duration: 1.5, ease: easeIn}} whileInView={{opacity: 1, x: 0}} viewport={{once: true}} className="container mx-auto my-20 py-4 pt-20 px-6 md:px-20 lg:px-32 w-full overflow-hidden" id="Projects">
        <h1 className="text-2xl sm:text-4xl mb-2 font-bold text-center">Projects <span className="font-light underline decoration-1 underline-offset-4">Completed</span></h1>
        <p className="text-gray-500 mx-auto max-w-80 text-center mb-8">Crafting Space, Building Legacies — Explore our Portfolio</p>
        {/* --------Slider Buttons----------- */}
        <div className="flex justify-end items-center mb-8">
            <button onClick={previousProject} className="p-3 bg-gray-300 rounded mr-2" aria-label="previous project"><FaAngleLeft  className="text-gray-700"/></button>
            <button onClick={nextProject} className="p-3 bg-gray-300 rounded mr-2" aria-label="next project"><FaAngleRight className="text-gray-700" /></button>
        </div>
        {/* -----------Projects Slider Container----------- */}
        <div className="overflow-hidden">
            <div className="flex gap-8 transition-transform duration-500 ease-in-out" 
            style={{transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`}}>
                {projectsData.map((project)=>{return(
                    <div key={project.id} className="relative shrink-0 w-full sm:w-1/4">
                        <img src={project.image} alt="" className="w-full h-auto mb-14"/>
                        <div className="absolute left-0 right-0 bottom-10 flex justify-center">
                            <div className="inline-block text-center bg-white w-3/4 px-4 py-2 shadow-md">
                                <h1>{project.title}</h1>
                                <p className="text-gray-600 text-sm">
                                    {project.price} 
                                    <span className="px-1"> | </span> 
                                    {project.location}
                                </p>
                            </div>
                        </div>
                    </div>
                )})}
            </div>
        </div>
    </motion.div>
  )
}
export default Projects
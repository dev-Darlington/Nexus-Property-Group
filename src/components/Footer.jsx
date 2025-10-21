import { images } from "../assets/assets"

const Footer = () => {
  return (
    <div className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden" id="Footer">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-start">
            <div className="w-full mb-8 md:w-1/3 md:mb-0">
                <img src={images.nexus2} alt="" className="w-20"/>
                <p className="mt-4 text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam architecto, illo obcaecati, provident perferendis incidunt quae facere illum ipsum iusto fugiat!</p>
            </div>
            <div className="w-full md:w-1/5 mb-8 md:mb-0">
                <h3 className="text-lg font-bold text-white mb-4 uppercase">Company</h3>
                <ul className="text-gray-400 space-y-2">
                    <li><a href="#Header" className="hover:text-white">Home</a></li>
                    <li><a href="#About" className="hover:text-white">About</a></li>
                    <li><a href="#Contact" className="hover:text-white">Contact Us</a></li>
                    <li><a href="#" className="hover:text-white">Privacy policy</a></li>
                </ul>
            </div>
            <div className="w-full md:w-1/3">
                <h3 className="text-lg font-bold text-white mb-4 uppercase">Subscribe to our newsletter</h3>
                <p className="text-gray-400 max-w-80 mb-8">The latest news, articles, and resources, delivered to your inbox weekly!</p>
                <div className="flex gap-2">
                    <input type="email" placeholder="Enter your email" className="p-2 rounded bg-gray-800 text-gray-400 border-gray-700 focus:outline-0 w-full md:w-auto"/>
                    <button className="py-2 px-8 rounded bg-blue-500 text-white">Subscribe</button>
                </div>
            </div>
        </div>
        <div className="border-t mt-10 pt-4 text-center text-gray-500 border-t-gray-700 capitalize">
            Copyright 2025 &copy; Nexus Property Group. All rights reserved
        </div>
    </div>
  )
}
export default Footer
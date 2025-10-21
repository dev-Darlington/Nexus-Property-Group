import brand_image from "./brand_image.jpg";
import hero_image from "./hero_image.jpg";
import nexus1 from "./nexus-logo1.png"
import nexus2 from "./nexus-logo2.png"
import nexus3 from "./nexus-logo3.png"
import profile_1 from "./profile_1.jpg";
import profile_2 from "./profile_2.jpg";
import profile_3 from "./profile_3.jpg";
import project_image1 from "./project_image1.jpg";
import project_image2 from "./project_image2.jpg";
import project_image3 from "./project_image3.jpg";
import project_image4 from "./project_image4.jpg";
import project_image5 from "./project_image5.jpg";
import project_image6 from "./project_image6.jpg";

export const images = {
    brand_image,
    hero_image,
    nexus1,
    nexus2,
    nexus3,
    profile_1,
    profile_2,
    profile_3,
    project_image1,
    project_image2,
    project_image3,
    project_image4,
    project_image5,
    project_image6,
}

export const projectsData = [
    {
        title: "Ave Maria",
        id: 1,
        location: "California",
        price: "$2,500,000",
        image: project_image1
    },
    {
        title: "Skyline Haven",
        id: 2,
        location: "Ohio",
        price: "$4,200,000",
        image: project_image2
    },
    {
        title: "Igodo Villa",
        id: 3,
        location: "Lagos",
        price: "$6,500,000",
        image: project_image3
    },
    {
        title: "Khasta Views",
        id: 4,
        location: "Moscow",
        price: "$1,500,000",
        image: project_image4
    },
    {
        title: "Angoo Suites",
        id: 5,
        location: "Canada",
        price: "$8,900,000",
        image: project_image5
    },
    {
        title: "Chrome Villa",
        id: 6,
        location: "New York",
        price: "$9,900,000",
        image: project_image6
    },
]

export const testimonialsData = [
    {
        name: "Anthony Martins",
        title: "Marketing Manager",
        image: profile_1,
        alt: `Portrait of ${name}`,
        id: 1,
        rating: 5,
        text: "Working with Nexus Property Group made buying our first home seamless and stress-free. Their agent was knowledgeable, patient, and negotiated a fantastic price for us. We felt supported through every step. Highly recommend their professional service.",
    },
    {
        name: "Sarah Higgins",
        title: "Product Developer",
        image: profile_2,
        alt: `Portrait of ${name}`,
        id: 2,
        rating: 5,
        text: "Selling our condo felt truly effortless thanks to Nexus Property Group. They priced it perfectly, and their marketing brought in multiple great offers quickly. We closed faster than expected, achieving a phenomenal sale price. I'd choose them again.",
    },
    {
        name: "Michelle Nwachukwu",
        title: "Businessman",
        image: profile_3,
        alt: `Portrait of ${name}`,
        id: 3,
        rating: 5,
        text: "Nexus Property Group helped me relocate and find the perfect neighborhood for our family. Their deep local insight was invaluable, and they handled all the logistics smoothly. Their dedication to finding my dream home exceeded all expectations. A truly five-star experience!",
    },
]
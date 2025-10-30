import React from "react";
import {
  ChevronRightIcon,
  PresentationChartBarIcon,
  CodeBracketIcon,
  NewspaperIcon,
} from "@heroicons/react/24/outline";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800">TNT</div>
          <ul className="hidden md:flex space-x-6">
            <li>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Team
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Layout: flex container */}
      <main className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12 items-start">
        {/* LEFT SIDE: Hero + Services */}
        <div className="flex-1 space-y-12">
          {/* Hero Section */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
              We are creative agency. <br /> We build digital work that you will
              love!
            </h1>
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg flex items-center space-x-2">
              <span>Explore our portfolio</span>
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Services Section */}
          <section className="grid sm:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <PresentationChartBarIcon className="h-10 w-10 text-purple-500 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Web Design Project
                </h3>
                <p className="text-gray-600 text-sm">
                  Web design that blends creativity with usability.
                </p>
                <a
                  href="#"
                  className="text-orange-500 hover:text-orange-600 mt-3 text-sm flex items-center"
                >
                  Read More <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <NewspaperIcon className="h-10 w-10 text-blue-500 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Digital Artwork
                </h3>
                <p className="text-gray-600 text-sm">
                  Art that blends creativity with technology.
                </p>
                <a
                  href="#"
                  className="text-orange-500 hover:text-orange-600 mt-3 text-sm flex items-center"
                >
                  Read More <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4 sm:col-span-2">
              <CodeBracketIcon className="h-10 w-10 text-green-500 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Website Development
                </h3>
                <p className="text-gray-600 text-sm">
                  Turning ideas into powerful digital platforms.
                </p>
                <a
                  href="#"
                  className="text-orange-500 hover:text-orange-600 mt-3 text-sm flex items-center"
                >
                  Read More <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT SIDE: Astronaut Slider */}
        <div
          className="flex-1 relative rounded-lg overflow-hidden shadow-xl h-64 md:h-96 lg:h-auto hidden lg:block"
          style={{ backgroundColor: "#1a1a2e" }}
        >
          <Swiper
            modules={[Scrollbar]}
            spaceBetween={20}
            slidesPerView={1}
            scrollbar={{ draggable: true }}
            className="w-[250px] lg:w-full lg:h-full"
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="relative">
                <img
                  src="../src/assets/astronaut.png"
                  alt="Astronaut in space"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 text-white text-sm">
                  <p className="font-semibold">Artwork project</p>
                  <p>Enjoy the space</p>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide>
              <div className="relative">
                <img
                  src="../src/assets/planet.png"
                  alt="Planet artwork"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 text-white text-sm">
                  <p className="font-semibold">Artwork project</p>
                  <p>Planet vibes</p>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="relative">
                <img
                  src="../src/assets/galaxy.png"
                  alt="Galaxy artwork"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 text-white text-sm">
                  <p className="font-semibold">Artwork project</p>
                  <p>Into the galaxy</p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </main>
    </div>
  );
}

export default App;

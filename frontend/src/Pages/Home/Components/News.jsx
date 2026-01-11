import React from 'react';
import { useMediaQuery } from '@mui/material';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Logo from "../../../assets/Logo.png";
import ppl from "../../../assets/ppl.png";
import Volunteer from "../../../assets/Volunteer.jpg";

const newsItems = [
  {
    title: "Parsippany Public Library",
    date: "April 18th 2024",
    summary: "On April 18th 2024, we held an open anti-vaping seminar at our local public library. This session was designed to equip parents with essential knowledge about the dangers of vaping and to provide them with strategies for guiding their children away from harmful behaviors",
    image: ppl
  },
  {
    title: "Eastlake Elementary School",
    date: "June 7th 2024",
    summary: "On June 7th 2024, we visited Eastlake Elementary and presented an anti-vaping seminar to the fifth graders. We're grateful for the opportunity to contribute to the community by supporting the students in making informed, healthy decisions.",
    image: Volunteer
  },
  {
    title: "Knollwood Elementary School",
    date: "June 17th 2024",
    summary: "On June 17th 2024, our team organized another student seminar at Knollwood Elementary. The session included a dynamic Q&A segment where students were encouraged to ask questions and express their thoughts.",
    image: Logo
  },
  {
    title: "Rockaway Meadow Elementary School",
    date: "June 19th 2024",
    summary: "On June 19th 2024, we were contacted by the principal at Rockaway Meadow to hold a seminar for their students! We happily accepted and were super grateful to educate them about the potential dangers and health impacts of vaping in an interactive and accessible way.",
    image: Volunteer
  },
  {
    title: "Bake Sale Fundraiser",
    date: "May 15th 2024",
    summary: "Our team organized a successful bake sale at the Parsippany Hills High School. All proceeds will go towards purchasing vape detectors for local schools. Thank you to everyone who supported our cause!",
    image: Logo
  },
  {
    title: "Community Car Wash",
    date: "May 22nd 2024",
    summary: "The Pure Air Project team hosted a community car wash event. We raised over $500 which will directly support our educational programs and outreach initiatives in local schools.",
    image: Volunteer
  },
  {
    title: "Spring Raffle Event",
    date: "June 1st 2024",
    summary: "Our spring raffle was a huge success! Local businesses donated amazing prizes, and we raised substantial funds for our vape detector initiative. Special thanks to all participants and donors!",
    image: Logo
  }
];

function NewsCard({ item }) {
  return (
    <div className="bg-white bg-opacity-10 shadow-inner shadow-[#9ABB9B] rounded-2xl p-6 flex flex-col h-auto border-[#678a6b] border-4 hover:scale-110 hover:shadow-2xl hover:shadow-[#9ABB9B] duration-300">
      <h2 className="text-[#678a6b] text-2xl font-semibold mb-2">{item.title}</h2>
      <p className="text-[#ffffff] font-bold mb-4">{item.date}</p>
      <p className="text-black flex-grow">{item.summary}</p>
      <div className="mt-4">
        <img className="h-auto w-full rounded-lg object-cover border-2 border-[#678a6b]" src={item.image} alt={item.title} />
      </div>
    </div>
  );
}

function News() {
  const isMobile = useMediaQuery('(max-width:768px)');

  const settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    adaptiveHeight: false,
  };

  return (
    <div className="bg-gradient-to-br from-purple-300 to-white py-24"> {/* Diagonal purple gradient */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-black text-center text-5xl md:text-9xl font-bold mb-12 font-bebas tracking-wide leading-tight">
          Our Work
        </h1>
        {isMobile ? (
          <div className="h-1/2"> 
            <Slider {...settings} className="h-full">
              {newsItems.map((item, index) => (
                <div key={index} className="h-full px-2">
                  <NewsCard item={item} />
                </div>
              ))}
            </Slider>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {newsItems.map((item, index) => (
              <NewsCard key={index} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default News;

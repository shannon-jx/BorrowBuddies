import React, { useEffect } from "react";
import Nav from "../../components/Nav";
import Map from "../../components/Map";
import DownArrow from "../../assets/images/down_arrow.png";

const Home = () => {
  useEffect(() => {
    const scrollToSection = () => {
      const section = document.getElementById("sectionToScrollTo");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    };

    document
      .getElementById("downArrow")
      .addEventListener("click", scrollToSection);

    return () => {
      document
        .getElementById("downArrow")
        .removeEventListener("click", scrollToSection);
    };
  }, []);

  return (
    <div>
      <div className="flex flex-col min-h-screen overflow-y-auto">
        <div className="sticky top-0 z-50">
          <Nav />
        </div>
        <div className="flex-grow xs:mt-12 md:mt-9 lg:mt-5 xl:mt-0">
          <Map />
        </div>
        <div className="relative w-full h-1/11 bg-black opacity-50 flex justify-center items-center">
          <img
            id="downArrow"
            src={DownArrow}
            className="relative z-10 cursor-pointer"
            alt="Down Arrow"
          />
        </div>
      </div>
      <div id="sectionToScrollTo" className="text-xl">
        All Categories
      </div>
    </div>
  );
};

export default Home;
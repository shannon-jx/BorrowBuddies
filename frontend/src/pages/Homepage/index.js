import React, { useEffect, useState } from "react";
import Nav from "../../components/Nav";
import Map from "../../components/Map/Map";
import DownArrow from "../../assets/images/down_arrow.png";
import { IoIosArrowDown } from "react-icons/io";
import ListComponent from "../../components/ListComponent";
import { ListingStatus } from "../../constants/enums";
import Pagination from "../../components/Pagination";

const Home = () => {
  
  const itemList = [
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 1", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "johnnytan22"} },
    { id: 1, itemName: "Item 2", type: ListingStatus.LOOKING_FOR, description: "Listing 2", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 46, user: {username: "jamiekohdf"} },
    { id: 1, itemName: "Item 3", type: ListingStatus.ITEM_FOUND, description: "Listing 3", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 89, user: {username: "wendyliu23"} },
    { id: 1, itemName: "Item 4", type: ListingStatus.ON_LOAN, description: "Listing 4", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 23, user: {username: "kayliegond3"} },
    { id: 1, itemName: "Item 5", type: ListingStatus.LOOKING_FOR, description: "Listing 5", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 45, user: {username: "tanweeyin3"} },
    { id: 1, itemName: "Item 6", type: ListingStatus.AVAILABLE, description: "Listing 6", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 56, user: {username: "sakfero"} },
    { id: 1, itemName: "Item 7", type: ListingStatus.LOOKING_FOR, description: "Listing 7", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 76, user: {username: "salkfdje"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.EXPIRED, description: "Listing 8", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 9", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 10", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 11", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 12", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 13", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 14", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 15", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 16", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 17", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 18", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 19", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 20", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 21", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 22", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 23", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 24", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 25", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 1", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "johnnytan22"} },
    { id: 1, itemName: "Item 2", type: ListingStatus.LOOKING_FOR, description: "Listing 2", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 46, user: {username: "jamiekohdf"} },
    { id: 1, itemName: "Item 3", type: ListingStatus.ITEM_FOUND, description: "Listing 3", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 89, user: {username: "wendyliu23"} },
    { id: 1, itemName: "Item 4", type: ListingStatus.ON_LOAN, description: "Listing 4", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 23, user: {username: "kayliegond3"} },
    { id: 1, itemName: "Item 5", type: ListingStatus.LOOKING_FOR, description: "Listing 5", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 45, user: {username: "tanweeyin3"} },
    { id: 1, itemName: "Item 6", type: ListingStatus.AVAILABLE, description: "Listing 6", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 56, user: {username: "sakfero"} },
    { id: 1, itemName: "Item 7", type: ListingStatus.LOOKING_FOR, description: "Listing 7", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 76, user: {username: "salkfdje"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.EXPIRED, description: "Listing 8", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 9", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 10", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 11", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 12", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 13", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 14", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 15", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 16", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 17", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 18", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 19", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 20", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 21", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 22", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 23", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 24", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 25", images: ['https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp'], pricePerDay: 12, user: {username: "janetan324"} }
  ];

  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    scrollToSection();
  }; 
  
  const scrollToSection = () => {
    const section = document.getElementById("trendingSection");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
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
      
      <div id="trendingSection" className="p-[20px]">
        <div className="flex flex-row items-center justify-between">
          <span className="text-l font-bold">All Categories</span>
          <div className="flex flex-row">
            <button className="border py-[10px] px-[20px] mx-[5px] rounded flex flex-row items-center bg-[#DDDDDD]">
              <span className="text-[12px] font-light text-[#737373]">Popularity</span> {/* Make this functional */}
              <IoIosArrowDown className="mx-[5px]" />
            </button>
            <button className="border py-[10px] px-[20px] rounded bg-[#23A6F0] text-white font-bold text-[12px]">Filter</button> {/* Make this functional */}
          </div>
        </div>

        <div className="h-[30px]"/>

        <div className="ml-[15px] text-xl font-bold">
          Trending
        </div>

        <div className="h-[10px]"/>
        
        <ListComponent
          itemList={itemList}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
        />

        <div className="h-[30px]"/>

        <Pagination 
          currentPage={currentPage}
          handlePageChange={handlePageChange}
          itemList={itemList}
        />
      </div>
    </div>
  );
};

export default Home;
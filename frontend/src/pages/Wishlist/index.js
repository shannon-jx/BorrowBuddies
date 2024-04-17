import React, { useState } from "react";
import ListComponent from "../../components/ListComponent";
import Nav from "../../components/Nav";
import Pagination from "../../components/Pagination";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import { ListingStatus } from "../../constants/enums";

const Wishlist = () => {

  const itemList = [
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 1", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "johnnytan22" } },
    { id: 1, itemName: "Item 2", type: ListingStatus.LOOKING_FOR, description: "Listing 2", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 46, user: { username: "jamiekohdf" } },
    { id: 1, itemName: "Item 3", type: ListingStatus.ITEM_FOUND, description: "Listing 3", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 89, user: { username: "wendyliu23" } },
    { id: 1, itemName: "Item 4", type: ListingStatus.ON_LOAN, description: "Listing 4", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 23, user: { username: "kayliegond3" } },
    { id: 1, itemName: "Item 5", type: ListingStatus.LOOKING_FOR, description: "Listing 5", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 45, user: { username: "tanweeyin3" } },
    { id: 1, itemName: "Item 6", type: ListingStatus.AVAILABLE, description: "Listing 6", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 56, user: { username: "sakfero" } },
    { id: 1, itemName: "Item 7", type: ListingStatus.LOOKING_FOR, description: "Listing 7", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 76, user: { username: "salkfdje" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.EXPIRED, description: "Listing 8", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 9", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 10", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 11", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 12", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 13", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 14", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 15", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 16", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 17", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 18", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 19", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 20", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 21", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 22", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 23", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 24", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 25", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 1", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "johnnytan22" } },
    { id: 1, itemName: "Item 2", type: ListingStatus.LOOKING_FOR, description: "Listing 2", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 46, user: { username: "jamiekohdf" } },
    { id: 1, itemName: "Item 3", type: ListingStatus.ITEM_FOUND, description: "Listing 3", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 89, user: { username: "wendyliu23" } },
    { id: 1, itemName: "Item 4", type: ListingStatus.ON_LOAN, description: "Listing 4", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 23, user: { username: "kayliegond3" } },
    { id: 1, itemName: "Item 5", type: ListingStatus.LOOKING_FOR, description: "Listing 5", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 45, user: { username: "tanweeyin3" } },
    { id: 1, itemName: "Item 6", type: ListingStatus.AVAILABLE, description: "Listing 6", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 56, user: { username: "sakfero" } },
    { id: 1, itemName: "Item 7", type: ListingStatus.LOOKING_FOR, description: "Listing 7", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 76, user: { username: "salkfdje" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.EXPIRED, description: "Listing 8", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 9", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 10", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 11", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 12", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 13", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 14", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 15", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 16", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 17", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 18", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 19", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 20", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 21", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 22", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.LOOKING_FOR, description: "Listing 23", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.AVAILABLE, description: "Listing 24", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } },
    { id: 1, itemName: "Item 1", type: ListingStatus.ON_LOAN, description: "Listing 25", images: [DEFAULT_PROFILE_PICTURE], pricePerDay: 12, user: { username: "janetan324" } }
  ];

  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="flex flex-col overflow-y-auto">
        <div className="sticky top-0 z-50">
          <Nav />
        </div>
      </div>

      <div className="p-[20px]">
        <div className="ml-[15px] text-2xl font-bold text-[#141416] mt-[100px]">
          Wishlist
        </div>

        <div className="h-[10px]" />

        <ListComponent
          itemList={itemList}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
        />

        <div className="h-[30px]" />

        <Pagination
          currentPage={currentPage}
          handlePageChange={handlePageChange}
          itemList={itemList}
        />
      </div>
    </div>
  );
};

export default Wishlist;
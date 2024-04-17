import OfferActions from "./OfferActions";

function OfferComponent({
  orderList,
  itemsPerPage,
  currentPage,
  handleItemClick,
}) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = currentPage * itemsPerPage;
  const itemsToShow = orderList.slice(startIndex, endIndex);
  console.log(itemsToShow);

  const statusStyles = (currentStatus) => {
    switch (currentStatus) {
      case "Pending":
        return "bg-blue";
      case "Accepted":
        return "bg-green";
      case "Rejected":
        return "bg-red";
      case "Withdrawn":
        return "bg-turquoise";
      case "Blocked":
        return "bg-black";
      default:
        return "";
    }
  };

  return (
    <>
      {itemsToShow.map((item, index) => (
        <div className="bg-offwhite w-[85%] md:w-[70%] flex relative border">
            <div className="flex flex-col w-full sm:flex-row my-3 md:my-5 items-center justify-between">
                <div className="flex">
                    <div className="flex mr-2 ml-4 md:mr-8 md:ml-8">
                        <img
                            className="h-[50px] md:h-[150px]"
                            src={item.listing.images[0]}
                            alt="Image"
                        />
                    </div>
                    <div className="flex flex-col justify-center mr-2 md:mr-8">
                        <p className="md:text-[24px] text-[10px] font-semibold text-dark-blue">
                        {item.listing.itemName}
                        </p>
                        <p className="text-dark-blue md:text-[16px] text-[10px]">
                        {item.listing.pricePerDay}
                        </p>
                        <p className="text-dark-grey md:text-[13px] text-[8px]">
                        Deposit price: {item.listing.depositAmount}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <button
                        className={`top-3 md:top-10 right-4 mb-3 mx-5 md:right-11 h-5 md:h-10 ${statusStyles(
                        item.offerStatus
                        )} flex justify-center items-center md:px-3 md:text-[14px] text-[8px] whitespace-nowrap w-[50px] md:w-36 mx-10 md:mx-16`}
                        disabled
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                        {item.offerStatus}
                        </span>
                    </button>
                    <OfferActions offer={item} />
                </div>
            </div>
            </div>
      ))}
    </>
  );
}

export default OfferComponent;
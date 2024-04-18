import OfferItem from "./OfferItem.js";

function OfferComponent({ offerList, itemsPerPage, currentPage, handleItemClick, fetchOffers }) {

    const startIndex = (currentPage - 1) * itemsPerPage;

    const endIndex = currentPage * itemsPerPage;

    const itemsToShow = offerList.slice(startIndex, endIndex);

    return (
        <>
            {itemsToShow.map((offer, index) => (
                <OfferItem key={index} offer={offer} fetchOffers={fetchOffers} />
            ))}
        </>
    );
}

export default OfferComponent;

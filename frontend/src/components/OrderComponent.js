import OrderItem from "./OrderItem";

function OrderComponent({ orderList, itemsPerPage, currentPage, handleItemClick }) {

    const startIndex = (currentPage - 1) * itemsPerPage;

    const endIndex = currentPage * itemsPerPage;

    const itemsToShow = orderList.slice(startIndex, endIndex);

    return (
        <>
            {itemsToShow.map((order, index) => (
                <OrderItem key={index} order={order} />
            ))}
        </>
    );
}

export default OrderComponent;

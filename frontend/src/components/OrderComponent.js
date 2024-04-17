import gucci from "../assets/images/gucci.png";
import { useEffect, useState } from "react";
import OrderItem from "./OrderItem";

function OrderComponent({ orderList, itemsPerPage, currentPage, handleItemClick }) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = currentPage * itemsPerPage;
  const itemsToShow = orderList.slice(startIndex, endIndex);
  console.log(itemsToShow);

  return (
    <>
      {itemsToShow.map((item, index) => (
        <OrderItem key={index} item={item}/>
      ))}
    </>
  );
}

export default OrderComponent;

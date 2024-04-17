import { useNavigate } from 'react-router-dom';
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import Avatar from "../Avatar";
import HeartButton from "../HeartButton";
import StatusLabel from "../StatusLabel";
import "./ListItem.css";

const ListItem = ({ item }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to listing details page with item ID
    navigate(`/listing-detail/${item.id}`);
  };

  return (
    // Add onClick to direct user to ListingDetailsPage
    <div className="relative flex flex-col border border-gray-200 rounded cursor-pointer" onClick={handleClick}>
      <div className="absolute flex flex-row p-2 items-start justify-between w-full">
        <HeartButton />
        <StatusLabel item={item} />
      </div>

      <img
        src={"https://www.cartier.sg/content/dam/rcq/car/23/88/32/6/2388326.png.scale.600.high.chain-bag-small-panth%C3%A8re-de-cartier-calfskin.png"}
        alt="Listing"
        className="object-cover flex flex-grow" />

      <div className="bg-[#E6E8EC] p-4">
        <div className="text-sm font-bold">{item.itemName}</div>
        <div className="flex flex-row">
          <div className="text-sm ml-2 italic">Category:</div>
          <div className="text-sm ml-1">{item.productCategory}</div>
        </div>
        <div className="flex flex-row">
          <div className="text-sm ml-2 italic">Condition:</div>
          <div className="text-sm ml-1">{item.condition}</div>
        </div>
        <div className="flex flex-row items-center py-[3px] mt-2">
          <Avatar src={item.images[0] ?? DEFAULT_PROFILE_PICTURE} className="mr-2" />
          <div className="text-[10px] text-gray-500">{item.user.username}</div>
        </div>
        <div className="text-end font-bold text-[12px]">
          ${item.pricePerDay}/day
        </div>
      </div>
    </div>
  );
};

export default ListItem;
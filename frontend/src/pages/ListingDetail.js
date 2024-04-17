import { useEffect, useState } from "react";
import { BsChat } from "react-icons/bs";
import { CiDeliveryTruck, CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { IoBagHandleOutline, IoHeartOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useNavigate, useParams } from 'react-router-dom';
import pic from "../assets/images/auth_background.png";
import skater from "../assets/images/skater.png";
import Carousel from "../components/Carousel";
import { ListingStatus } from "../constants/enums";
import { useAuth } from "../context/AuthContext.js";

const slides1 = [skater, skater, pic, pic, pic];

function ListingDetail() {
  const [itemStatus, setItemStatus] = useState("lookingFor");
  const [buttonColour, setButtonColour] = useState("#FFFFFF");
  const [currSlideIndex, setCurrSlideIndex] = useState(0);
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [open, setOpen] = useState(false);

  const handleClickToOpen = () => {
    setOpen(true);
  };

  const handleToClose = () => {
    setOpen(false);
  };

  const slides1 = [skater, skater, pic, pic, pic];

  //mock data
  const itemList = [
    {
      id: 1,
      itemName: "Item 1",
      type: ListingStatus.AVAILABLE,
      description: "Listing 1",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "johnnytan22" },
      postalCode: 119278,
      tab: "BORROWER",
      lng: 43.2573529,
      lat: -79.8675813,
    },
    {
      id: 2,
      itemName: "Item 2",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 2",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 46,
      user: { username: "jamiekohdf" },
      postalCode: 119278,
      tab: "BORROWER",
      lng: 103.7577777778,
      lat: 1.3219444444,
    },
    {
      id: 3,
      itemName: "Item 3",
      type: ListingStatus.ITEM_FOUND,
      description: "Listing 3",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 89,
      user: { username: "wendyliu23" },
      postalCode: 119278,
      tab: "BORROWER",
      lng: 103.7577777778,
      lat: 1.3219444444,
    },
    {
      id: 4,
      itemName: "Item 4",
      type: ListingStatus.ON_LOAN,
      description: "Listing 4",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 23,
      user: { username: "kayliegond3" },
      postalCode: 119278,
      tab: "BORROWER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 5,
      itemName: "Item 5",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 5",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 45,
      user: { username: "tanweeyin3" },
      postalCode: 119278,
      tab: "BORROWER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 6,
      itemName: "Item 6",
      type: ListingStatus.AVAILABLE,
      description: "Listing 6",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 56,
      user: { username: "sakfero" },
      postalCode: 119278,
      tab: "LENDER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 7,
      itemName: "Item 7",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 7",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 76,
      user: { username: "salkfdje" },
      postalCode: 119278,
      tab: "LENDER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 8,
      itemName: "Item 8",
      type: ListingStatus.EXPIRED,
      description: "Listing 8",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 9,
      itemName: "Item 9",
      type: ListingStatus.ON_LOAN,
      description: "Listing 9",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
      lng: 103.774,
      lat: 1.3,
    },
    {
      id: 10,
      itemName: "Item 10",
      type: ListingStatus.AVAILABLE,
      description: "Listing 10",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 11,
      itemName: "Item 11",
      type: ListingStatus.ON_LOAN,
      description: "Listing 11",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 12,
      itemName: "Item 12",
      type: ListingStatus.AVAILABLE,
      description: "Listing 12",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 13,
      itemName: "Item 13",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 13",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 14,
      itemName: "Item 14",
      type: ListingStatus.ON_LOAN,
      description: "Listing 14",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 15,
      itemName: "Item 15",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 15",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 16,
      itemName: "Item 16",
      type: ListingStatus.AVAILABLE,
      description: "Listing 16",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 17,
      itemName: "Item 17",
      type: ListingStatus.ON_LOAN,
      description: "Listing 17",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 18,
      itemName: "Item 18",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 18",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 19,
      itemName: "Item 19",
      type: ListingStatus.AVAILABLE,
      description: "Listing 19",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 20,
      itemName: "Item 20",
      type: ListingStatus.AVAILABLE,
      description: "Listing 20",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 21,
      itemName: "Item 21",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 21",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 22,
      itemName: "Item 22",
      type: ListingStatus.ON_LOAN,
      description: "Listing 22",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 23,
      itemName: "Item 23",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 23",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 24,
      itemName: "Item 24",
      type: ListingStatus.AVAILABLE,
      description: "Listing 24",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 25,
      itemName: "Item 25",
      type: ListingStatus.ON_LOAN,
      description: "Listing 25",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 26,
      itemName: "Item 26",
      type: ListingStatus.AVAILABLE,
      description: "Listing 1",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "johnnytan22" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 27,
      itemName: "Item 27",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 2",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 46,
      user: { username: "jamiekohdf" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 28,
      itemName: "Item 28",
      type: ListingStatus.ITEM_FOUND,
      description: "Listing 3",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 89,
      user: { username: "wendyliu23" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 29,
      itemName: "Item 29",
      type: ListingStatus.ON_LOAN,
      description: "Listing 4",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 23,
      user: { username: "kayliegond3" },
      postalCode: 160053,
      tab: "LENDER",
    },
    {
      id: 30,
      itemName: "Item 30",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 5",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 45,
      user: { username: "tanweeyin3" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 31,
      itemName: "Item 31",
      type: ListingStatus.AVAILABLE,
      description: "Listing 6",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 56,
      user: { username: "sakfero" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 32,
      itemName: "Item 32",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 7",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 76,
      user: { username: "salkfdje" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 33,
      itemName: "Item 33",
      type: ListingStatus.EXPIRED,
      description: "Listing 8",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 34,
      itemName: "Item 34",
      type: ListingStatus.ON_LOAN,
      description: "Listing 9",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 35,
      itemName: "Item 35",
      type: ListingStatus.AVAILABLE,
      description: "Listing 10",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 36,
      itemName: "Item 36",
      type: ListingStatus.ON_LOAN,
      description: "Listing 11",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 37,
      itemName: "Item 37",
      type: ListingStatus.AVAILABLE,
      description: "Listing 12",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 38,
      itemName: "Item 38",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 13",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 39,
      itemName: "Item 39",
      type: ListingStatus.ON_LOAN,
      description: "Listing 14",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 40,
      itemName: "Item 40",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 15",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 41,
      itemName: "Item 41",
      type: ListingStatus.AVAILABLE,
      description: "Listing 16",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 42,
      itemName: "Item 42",
      type: ListingStatus.ON_LOAN,
      description: "Listing 17",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 43,
      itemName: "Item 43",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 18",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 44,
      itemName: "Item 44",
      type: ListingStatus.AVAILABLE,
      description: "Listing 19",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 45,
      itemName: "Item 45",
      type: ListingStatus.AVAILABLE,
      description: "Listing 20",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 46,
      itemName: "Item 46",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 21",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 47,
      itemName: "Item 47",
      type: ListingStatus.ON_LOAN,
      description: "Listing 22",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 48,
      itemName: "Item 48",
      type: ListingStatus.LOOKING_FOR,
      description: "Listing 23",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 49,
      itemName: "Item 49",
      type: ListingStatus.AVAILABLE,
      description: "Listing 24",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
    {
      id: 50,
      itemName: "Item 50",
      type: ListingStatus.ON_LOAN,
      description: "Listing 25",
      images: [
        "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
      ],
      pricePerDay: 12,
      user: { username: "janetan324" },
      postalCode: 119278,
      tab: "LENDER",
    },
  ];

  const navigate = useNavigate();

  const { user } = useAuth();

  const { id } = useParams();

  const [item, setItem] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState(null);

  const [isOwner, setIsOwner] = useState(false);

  const [wishlistItemId, setWishlistItemId] = useState(-1);

  const [currSlideIndex, setCurrSlideIndex] = useState(0);

    useEffect(() => {
        const fetchItem = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await axios.get(`/listings/${id}`);
                setItem(response.data.listing);
                if (user) {
                    setIsOwner(response.data.listing.user.id === user.id);
                    try {
                        const wishlistResponse = await axios.get(`/wishlists/${user.id}/${response.data.listing.id}`);
                        setWishlistItemId(wishlistResponse.data.wishlistItemId);
                    } catch (error) {
                        console.error('Error checking wishlist status:', error);
                        setWishlistItemId(-1);
                    }
                }
            } catch (error) {
                setError('Failed to fetch item details');
                console.error('Error fetching item details:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchItem();
    }, [id, user]);

    const handleWishlistToggle = async () => {
        if (wishlistItemId === -1) {
            try {
                const response = await axios.post('/wishlists', { userId: user.id, listingId: item.id });
                setWishlistItemId(response.data.wishlistItem.id);
            } catch (error) {
                console.error('Error adding to wishlist:', error);
            }
        } else {
            try {
                await axios.delete(`/wishlists/${wishlistItemId}`);
                setWishlistItemId(-1);
            } catch (error) {
                console.error('Error removing from wishlist:', error);
            }
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!item) {
        return <div>Item not found.</div>;
    }

    const isBorrowingDetail = [ListingStatus.ON_LOAN, ListingStatus.AVAILABLE].includes(item.listingStatus);

  return (
    <div className="flex flex-col min-h-screen mb-12">
      <span className="flex flex-row pl-5 pt-3 md:pl-10 md:pt-5 cursor-pointer" onClick={goBack}>
        <IoIosArrowBack color="#A5A5A5" size={"1rem"} className="" />
        <p className="font-poppins text-[12px] md:ml-1">Listing</p>
      </span>
      <div className="flex flex-grow justify-center items-center md:justify-end flex-col md:flex-row">
        <div className="pt-5 flex flex-col w-1/2 items-center justify-end lg:translate-x-[10%]">
          <div className="flex justify-end">
            {/* <img className="w-1/2" src={skater} /> */}
            <div className="md:w-[70%] w-full md:mr-10">
              <Carousel className="" autoSlide={false} setCurrSlideIndex={setCurrSlideIndex}>
                {slides1.map((slide, index) => (
                  <img
                    key={index}
                    src={slide}
                    className="w-full flex object-contain"
                    alt="Carousel slide"
                  />
                ))}
              </Carousel>
            </div>
          </div>
          <div className="flex flex-row items-start md:pl-5 pl-0 justify-between pt-2 md:pt-3">
            {slides1.map((slide, index) => (
              <img
                key={index}
                src={slide}
                className={`pl-1 pr-1 md:mr-1 md:max-h-[45px] max-h-[35px] ${currSlideIndex === index ? 'border-2 border-light-blue' : ''
                  }`}
                alt={`Slide ${index}`}
              />
            ))}
          </div>
        </div>

                    <div className="flex justify-center items-center w-[80%] md:pr-10 lg:pr-0">
                        <div className="flex flex-col mt-5">
                            <div className="w-[70px] h-10 inline-flex justify-center pt-1 pb-1">
                                <StatusLabel item={item} />
                            </div>
                            <div className="flex flex-row pt-5">
                                <p className="text-[24px] font-semibold font-poppins">
                                    {item.itemName}
                                </p>
                                {user && (
                                    !isOwner && (
                                        <div className="ml-3 mt-0.5 cursor-pointer" onClick={handleWishlistToggle}>
                                            {wishlistItemId !== -1 ? (
                                                <IoHeart color="#F43F5E" className="text-3xl" />
                                            ) : (
                                                <IoHeartOutline color="#A5A5A5" className="text-3xl" />
                                            )}
                                        </div>
                                    )
                                )}
                            </div>
                            <p className="text-dark-grey font-semibold font-poppins text-[16px]">
                                ${item.pricePerDay.toFixed(2)}/day
                            </p>
                            <p className="text-black font-poppins text-[14px] font-semibold pt-5">
                                Description
                            </p>
                            <p className="text-black font-poppins font-regular text-[13px] pt-2 mb-5 md:w-[80%]">
                                {item.description}
                            </p>
                            <hr className="md:w-[80%]"></hr>
                            <div className="flex flex-row pt-2">
                                <div className="flex flex-row">
                                    <VscWorkspaceTrusted color="#B6B6B6" size={"1rem"} className="mt-[2px]" />
                                    <p className="pl-2 text-[12px]">Brand New</p>
                                </div>
                                <div className="flex flex-row ml-5">
                                    <CiLocationOn color="#B6B6B6" size={"1.2rem"} className="" />

                                    <p className="pl-1 text-[12px]">Tampines</p>
                                </div>
                            </div>

                            <div className="flex flex-row w-full">
                                {user ? (
                                    isOwner ? (
                                        <p className="text-dark-blue font-semibold mt-7">
                                            You are the owner of this listing.
                                        </p>
                                    ) : (
                                        <>
                                            <button className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-7 pr-7 md:pl-10 md:pr-10">
                                                <BsChat color="#252B42" size="1rem" className="mr-2 mt-[2px]" />
                                                Chat
                                            </button>
                                            {!isBorrowingDetail ? (
                                                <div className="flex flex-row mt-7 border-2 border-dark-blue rounded-[20px] ml-5">
                                                    <input
                                                        type="text"
                                                        className="w-full sm:w-auto outline-none font-poppins text-[14px] ml-3"
                                                        placeholder="Enter your offer"
                                                    />
                                                    <button className="pb-1.5 pt-1.5 pr-4 pl-4 bg-dark-blue rounded-r-[20px]">
                                                        <span className="flex flex-row">
                                                            <IoBagHandleOutline color="#FFFFFF" size="1rem" className="mt-[2px] hidden md:block" />
                                                            <p className="text-[14px] md:ml-2 text-white font-semibold font-poppins">
                                                                Offer
                                                            </p>
                                                        </span>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button className="ml-5 flex flex-row text-[14px] mt-7 rounded-[20px] text-white font-semibold bg-dark-blue pb-2 pt-2 pl-10 pr-10 md:pl-20 md:pr-20">
                                                    <IoBagHandleOutline color="#FFFFFF" size="1rem" className="mr-2 mt-[2px]" />
                                                    Borrow
                                                </button>
                                            )}
                                        </>
                                    )
                                ) : (
                                    <p className="text-dark-blue font-semibold mt-7">
                                        Please log in to chat or make an offer.
                                    </p>
                                )}
                            </div>

                            {isBorrowingDetail && (
                                <div className="flex flex-col border border-light-grey border-1 rounded-lg w-full md:w-[90%] lg:w-[80%] justify-center pl-3 pb-3 translate-y-[55%]">
                                    <div className="flex flex-row mb-3 mt-3">
                                        <CiDeliveryTruck color="#23A6F0" size={"1.5rem"} className="mr-3"
                                        />
                                        <div className="flex flex-col font-poppins">
                                            <span className="flex flex-row font-semibold text-dark-blue text-[12px]">
                                                <p>Delivery</p>
                                                <p className="ml-2">+$3</p>
                                            </span>
                                            <p className="text-dark-grey text-[10px] underline underline-offset-2">
                                                Normal mail
                                            </p>
                                        </div>
                                    </div>
                                    <hr></hr>
                                    <div className="flex flex-row mt-3">
                                        <IoBagHandleOutline color="#23A6F0" size={"1.3rem"} className="mr-3.5 mt-[2px]"
                                        />
                                        <div className="flex flex-col font-poppins">
                                            <span className="flex flex-row font-semibold text-dark-blue text-[12px]">
                                                <p>Pickups at Tampines</p>
                                                <p className="ml-2">+$3</p>
                                            </span>
                                            <p className="text-dark-grey text-[10px] underline underline-offset-2">
                                                Timings to be discussed via chat
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default ListingDetail;

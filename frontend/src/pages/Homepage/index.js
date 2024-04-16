import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import DownArrow from "../../assets/images/down_arrow.png";
import ListComponent from "../../components/ListComponent";
import Map from "../../components/Map/Map";
import Nav from "../../components/Nav";
import Pagination from "../../components/Pagination";
import SearchBar from "../../components/SearchBar/SearchBar";
import { ListingStatus } from "../../constants/enums";
import { useAuth } from "../../context/AuthContext";

const Home = () => {
    const { user } = useAuth();
    console.log(user);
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

    const itemsPerPage = 12;
    const [currentPage, setCurrentPage] = useState(1);
    const handlePageChange = (page) => {
        setCurrentPage(page);
        scrollToSection();
    };
    const [filteredItems, setFilteredItems] = useState(itemList);

    const handleTabChange = (tab) => {
        // Filter items based on the selected tab
        const filteredItems = itemList.filter((item) => {
            if (tab === "VIEW_ALL") {
                return true; // Show all items if 'View All' tab is selected
            } else {
                return item.tab === tab; // Filter items based on the selected tab
            }
        });

        setFilteredItems(filteredItems);
        setCurrentPage(1);
    };

    const [searchQuery, setSearchQuery] = useState("");

    async function getCoordinates(postalCode) {
        const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;
        try {
            const response = await axios.get(url);
            if (response.data.found > 0) {
                const result = response.data.results[0];
                return {
                    latitude: parseFloat(result.LATITUDE),
                    longitude: parseFloat(result.LONGITUDE),
                };
            }
            throw new Error("No coordinates found for the given postal code.");
        } catch (error) {
            console.error("Error fetching coordinates:", error);
            throw error;
        }
    }

    const [longitude, setLongitude] = useState(103.8198);
    const [latitude, setLatitude] = useState(1.3521);
    const [zoom, setZoom] = useState(11.5);
    const handleSearch = ({ searchQuery, minPrice, maxPrice, postalCode }) => {
        setSearchQuery(searchQuery.trim()); // Update the search query state

        try {
            let filtered = itemList;

            if (postalCode != null && postalCode.trim() !== "") {
                getCoordinates(postalCode)
                    .then(({ latitude, longitude }) => {
                        // Filter items based on the proximity to the specified location
                        console.log(latitude);
                        console.log(longitude);
                        setLatitude(latitude);
                        setLongitude(longitude);
                        filtered = filtered.filter((item) => {
                            console.log(item.itemName);
                            console.log(
                                calculateDistance(item.lat, item.lng, latitude, longitude)
                            );
                            return (
                                calculateDistance(item.lat, item.lng, latitude, longitude) <= 10
                            );
                        });

                        // Log filtered items
                        console.log(filtered);
                        setFilteredItems(filtered);

                        // Perform further operations with the filtered data
                        // For example, update state or render filtered items in the UI
                    })
                    .catch((error) => {
                        console.error("Error fetching coordinates:", error);
                    });
            }
            // Filter items based on the search query
            if (searchQuery.trim() !== "") {
                filtered = filtered.filter((item) => {
                    return item.itemName
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase());
                });
            }

            // Filter items based on the price range
            if (minPrice !== "" || maxPrice !== "") {
                filtered = filtered.filter((item) => {
                    return (
                        (maxPrice === "" && minPrice === "") ||
                        (item.pricePerDay >= minPrice && item.pricePerDay <= maxPrice)
                    );
                });
            }

            setFilteredItems(filtered);
            setCurrentPage(1);
        } catch (error) {
            console.error(
                "Error occurred while converting postal code to coordinates:",
                error
            );
            // Handle error fetching coordinates
        }
    };

    function toRadians(degrees) {
        return (degrees * Math.PI) / 180;
    }

    function calculateDistance(lat1, lon1, lat2, lon2) {
        // Radius of the earth in kilometers
        const R = 6371;

        // Convert latitude and longitude from degrees to radians
        const lat1Rad = toRadians(lat1);
        const lon1Rad = toRadians(lon1);
        const lat2Rad = toRadians(lat2);
        const lon2Rad = toRadians(lon2);

        // Calculate differences in latitude and longitude
        const dLat = lat2Rad - lat1Rad;
        const dLon = lon2Rad - lon1Rad;

        // Calculate distance using Haversine formula
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1Rad) *
            Math.cos(lat2Rad) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;

        return distance;
    }

    useEffect(() => {
        // Filter items based on the search query
        const filtered = itemList.filter((item) => {
            return item.itemName.toLowerCase().includes(searchQuery.toLowerCase());
        });
        setFilteredItems(filtered);
        setCurrentPage(1);
    }, [searchQuery]);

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
                <div className="sticky top-0 z-10">
                    <Nav />
                    <div className="flex justify-center items-center">
                        <div className="absolute mt-64 z-1">
                            <SearchBar
                                onSearch={handleSearch}
                                onTabChange={handleTabChange}
                            />
                        </div>
                    </div>
                </div>
                <div className="relative z-0">
                    <Map latitude={latitude} longitude={longitude} />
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
                    <span className="text-l font-bold mt-40">All Categories</span>
                    <div className="flex flex-row mt-40">
                        <button className="border py-[10px] px-[20px] mx-[5px] rounded flex flex-row items-center bg-[#DDDDDD]">
                            <span className="text-[12px] font-light text-[#737373]">
                                Popularity
                            </span>{" "}
                            {/* Make this functional */}
                            <IoIosArrowDown className="mx-[5px]" />
                        </button>
                        <button className="border py-[10px] px-[20px] rounded bg-[#23A6F0] text-white font-bold text-[12px]">
                            Filter
                        </button>{" "}
                        {/* Make this functional */}
                    </div>
                </div>

                <div className="h-[30px]" />

                <div className="ml-[15px] text-xl font-bold">Trending</div>

                <div className="h-[10px]" />

                <ListComponent
                    itemList={filteredItems}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                />

                <div className="h-[30px]" />

                <Pagination
                    currentPage={currentPage}
                    handlePageChange={handlePageChange}
                    itemList={filteredItems}
                />
            </div>
        </div>
    );
};

export default Home;
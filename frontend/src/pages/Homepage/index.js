import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DownArrow from "../../assets/images/down_arrow.png";
import ListComponent from "../../components/ListComponent";
import Map from "../../components/Map/Map";
import Nav from "../../components/Nav";
import Pagination from "../../components/Pagination";
import SearchBar from "../../components/SearchBar/SearchBar";
import axios from "../../api/axios";
import { ToastContainer } from "react-toastify";
import LoadingSpinner from "../../components/Loading/Loading";
import { DEFAULT_PROFILE_PICTURE, DEFAULT_LISTING_PICTURE } from "../../constants/constants";

const Home = () => {

    const { category } = useParams();

    const [itemList, setItemList] = useState([]);

    const [filteredItems, setFilteredItems] = useState([]);

    const [activeTab, setActiveTab] = useState("VIEW_ALL");

    const [currentPage, setCurrentPage] = useState(1);

    const [isLoading, setIsLoading] = useState(true);

    function revertCategoryFormat(formattedCategory) {
        if (formattedCategory && formattedCategory !== "") {
            const stringWithSpaces = formattedCategory.replace(/-/g, " ");

            const originalCategory = stringWithSpaces
                .toLowerCase()
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

            return originalCategory;
        }
        return "";
    }

    let categoryName = revertCategoryFormat(category) || "All Categories";

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const endpoint = category ? `/listings/categories/${category}` : '/listings';
                const response = await axios.get(endpoint);
                const listings = response.data.listings.map(async item => {
                    const listingImageURL = await fetchListingImage(item.id);
                    const profileImageURL = await fetchProfileImage(item.user.id);
                    console.log({ ...item, listingImageURL, profileImageURL });
                    return { ...item, listingImageURL, profileImageURL };
                });
                Promise.all(listings).then(completeListings => {
                    setItemList(completeListings);
                    setIsLoading(false);
                });
            } catch (error) {
                console.error("Error fetching listings:", error);
                setIsLoading(false);
            }
        };
        fetchListings();
    }, [category]);

    const fetchListingImage = async (listingId) => {
        try {
            const response = await axios.get(`/images/listings/${listingId}`);
            if (response.data.images.length > 0) {
                return response.data.images[0];
            }
            return DEFAULT_LISTING_PICTURE;
        } catch (error) {
            return DEFAULT_LISTING_PICTURE;
        }
    };

    const fetchProfileImage = async (userId) => {
        try {
            const response = await axios.get(`/images/listings/${userId}`);
            if (response.data.images.length > 0) {
                return response.data.image;
            }
            return DEFAULT_PROFILE_PICTURE;
        } catch (error) {
            return DEFAULT_PROFILE_PICTURE;
        }
    };

    useEffect(() => {
        const filtered = itemList.filter(item => {
            return activeTab === "VIEW_ALL" || item.listingType === activeTab;
        });
        setFilteredItems(filtered);
        setCurrentPage(1);
    }, [itemList, activeTab]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    const itemsPerPage = 12;

    const handlePageChange = (page) => {
        setCurrentPage(page);
        scrollToSection();
    };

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

    const [searchQuery, setSearchQuery] = useState("");

    const [longitude, setLongitude] = useState(103.8198);

    const [latitude, setLatitude] = useState(1.3521);

    const [zoom] = useState(18);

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
                                calculateDistance(item.latitude, item.longitude, latitude, longitude)
                            );
                            return (
                                calculateDistance(item.latitude, item.longitude, latitude, longitude) <= 10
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
    }, [searchQuery, itemList]);

    const scrollToSection = () => {
        const section = document.getElementById("trendingSection");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        const downArrowElement = document.getElementById("downArrow");

        if (downArrowElement) {
            downArrowElement.addEventListener("click", scrollToSection);

            return () => {
                downArrowElement.removeEventListener("click", scrollToSection);
            };
        }

        // If element with ID "downArrow" is not found, return a no-op function
        return () => { };
    }, []); // Empty dependency array to run only once on mount

    useEffect(() => {
        if (isLoading) {
            const timeout = setTimeout(() => {
                window.location.reload();
            }, 1000);

            return () => clearTimeout(timeout);
        }
    }, [isLoading]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div>
            <ToastContainer position="top-right" autoClose={1000} />
            <div className="flex flex-col min-h-screen overflow-y-auto">
                <div className="sticky top-0 z-10">
                    <Nav />
                    <div className="flex justify-center items-center">
                        <div className="absolute justify-center mt-56 z-1">
                            <SearchBar
                                onSearch={handleSearch}
                                onTabChange={handleTabChange}
                            />
                        </div>
                    </div>
                </div>
                <div className="relative z-0">
                    <Map latitude={latitude} longitude={longitude} zoom={zoom} itemList={filteredItems} />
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
                    <span className="text-xl font-bold mt-40">{categoryName}</span>
                </div>

                <div className="h-[30px]" />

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

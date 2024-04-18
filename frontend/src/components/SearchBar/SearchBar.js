import "@maptiler/geocoding-control/maplibregl";
import axios from "axios";
import "maplibre-gl/dist/maplibre-gl.css";
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { RiPriceTag3Line } from "react-icons/ri";
import { SlLocationPin } from "react-icons/sl";

const SearchBar = ({ onSearch, onTabChange }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [postalCode, setPostalCode] = useState("");
    const [selectedTab, setSelectedTab] = useState('VIEW_ALL');
    const [priceRangeOpen, setPriceRangeOpen] = useState(false);

    const handleSearch = async () => {
        try {
            if (postalCode != null && postalCode.trim() !== "") {
                const { latitude, longitude } = await getCoordinates(postalCode);
                console.log(latitude, longitude);
            }
            onSearch({ searchQuery, minPrice, maxPrice, postalCode });
        } catch (error) {
            console.error('Error occurred while converting postal code to coordinates:', error);
        }
    };

    async function getCoordinates(postalCode) {
        const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;
        try {
            const response = await axios.get(url);
            if (response.data.found > 0) {
                const result = response.data.results[0];
                return {
                    latitude: parseFloat(result.LATITUDE),
                    longitude: parseFloat(result.LONGITUDE)
                };
            }
            throw new Error('No coordinates found for the given postal code.');
        } catch (error) {
            console.error('Error fetching coordinates:', error);
            throw error;
        }
    }

    const handleTabChange = (tab) => {
        // Call the onTabChange callback with the selected tab
        setSelectedTab(tab);
        onTabChange(tab);
    };

    return (
        <div className="flex justify-center p-2">
            <div className="fixed z-[-1] flex items-center p-2 bg-white shadow-md rounded">
                <div className="flex items-center">
                    <div className="flex items-center border rounded py-0">
                        <div className="">
                            <input
                                type="text"
                                placeholder="Let us know what you need/have to lend!"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-2 pr-4 py-2 w-full lg:mr-80 outline-none xs:text-xs lg:text-base"
                            />
                        </div>
                        <div className="h-full border-l flex items-center px-2">
                            <RiPriceTag3Line />
                        </div>
                        <div className="relative">
                            <button
                                onClick={() => setPriceRangeOpen(!priceRangeOpen)}
                                className="px-1 py-2 outline-none flex w-[120px] items-center"
                            >
                                Price Range
                                <svg className="h-5 w-5 absolute right-0 mr-2 pointer-events-none" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" d="M10 12l-4-4h8l-4 4z" clipRule="evenodd" />
                                </svg>
                            </button>
                            {priceRangeOpen && (
                                <div className="absolute ml-[-30px] mt-5 py-2 w-40 bg-white border rounded shadow-md z-10">
                                    <input
                                        type="number"
                                        placeholder="Min Price"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="px-1 py-2 outline-none w-full"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max Price"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="px-1 py-2 outline-none w-full"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="h-full border-l flex items-center px-2 ml-1">
                            <SlLocationPin />
                        </div>
                        <input
                            type="text"
                            placeholder="Postal Code"
                            id="postalCode"
                            value={postalCode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            className="px-0 py-2 outline-none md:w-20 lg:w-32 xs:text-xs lg:text-base"
                        />
                        <div className="h-full border-l"></div>
                        <button
                            onClick={handleSearch}
                            className="bg-dark-blue text-white px-4 py-4 rounded-r hover:bg-turquoise flex items-center"
                        >
                            <FiSearch />
                        </button>
                    </div>
                    <div className="ml-4 border p-1 rounded md:text-xs hidden lg:flex">
                        <button onClick={() => handleTabChange('LENDER')} className={`px-2 mr-1 py-2 rounded ${selectedTab === 'LENDER' ? 'bg-gray-200' : ''}`}>Borrow</button>
                        <button onClick={() => handleTabChange('BORROWER')} className={`px-2 py-2 mr-1 rounded ${selectedTab === 'BORROWER' ? 'bg-gray-200' : ''}`}>Lend</button>
                        <button onClick={() => handleTabChange('VIEW_ALL')} className={`px-2 py-2 rounded ${selectedTab === 'VIEW_ALL' ? 'bg-gray-200' : ''}`}>View All</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;

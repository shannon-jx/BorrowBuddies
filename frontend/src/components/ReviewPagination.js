import React from 'react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const ReviewPagination = ({
    currentPage,
    handlePageChange,
    reviewList
}) => {
    const renderPageNumbers = () => {
        const lastPage = Math.ceil(reviewList.length / 10);
        const pageNumbers = [];

        if (lastPage <= 3) {
            for (let i = 1; i <= lastPage; i++) {
                pageNumbers.push(i);
            }
        } else {
            if (currentPage >= 3) {
                pageNumbers.push("...");
            }

            if (currentPage === 1) {
                pageNumbers.push(currentPage, currentPage + 1);
            } else if (lastPage - currentPage < 2) {
                pageNumbers.push(lastPage - 2, lastPage - 1, lastPage);
            } else {
                pageNumbers.push(currentPage - 1, currentPage, currentPage + 1);
            }

            if (lastPage - currentPage > 2) {
                pageNumbers.push("...", lastPage);
            } else if (lastPage - currentPage === 2) {
                pageNumbers.push(lastPage);
            }
        }

        return pageNumbers.map((page, index) => (
            <React.Fragment key={page}>
                {page === "..." ? (
                    <span className="flex items-center justify-center border border-[#DFE3E8] mx-1 border cursor-default h-7 w-7 rounded font-bold">
                        {page}
                    </span>
                ) : (
                    <button
                        id='pages'
                        className={`flex items-center justify-center border border-[#DFE3E8] mx-1 h-7 w-7 rounded font-bold ${page === currentPage ? "border-[#23A6F0] text-[#23A6F0]" : ""
                            }`}
                        variant="outline"
                        onClick={() => {
                            if (typeof page === "number") {
                                handlePageChange(page);
                            }
                        }}
                    >
                        {page}
                    </button>
                )}
            </React.Fragment>
        ));
    };

    return (
        <div className="flex justify-center">
            <div className="flex items-center">
                <button
                    className={`flex items-center justify-center border border-[#DFE3E8] mr-2 h-7 w-7 rounded ${currentPage === 1 ? "text-[#C4CDD5] bg-[#919EAB] opacity-50" : "text-[#C4CDD5]"
                        }`}
                    disabled={currentPage === 1}
                    variant="outline"
                    onClick={() => handlePageChange(currentPage - 1)}
                >
                    <IoIosArrowBack />
                </button>
                {renderPageNumbers()}
                <button
                    className={`flex items-center justify-center border border-[#DFE3E8] ml-2 px-2 h-7 w-7 rounded ${currentPage === Math.ceil(reviewList.length / 12)
                            ? "text-[#C4CDD5] bg-[#919EAB] opacity-50"
                            : "text-[#C4CDD5]"
                        }`}
                    disabled={currentPage === Math.ceil(reviewList.length / 12)}
                    variant="outline"
                    onClick={() => handlePageChange(currentPage + 1)}
                >
                    <IoIosArrowForward />
                </button>
            </div>
        </div>
    );
}

export default ReviewPagination
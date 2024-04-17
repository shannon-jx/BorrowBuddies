import Review from "./Review/Review";

const ReviewComponent = ({ reviewList, reviewsPerPage, currentPage }) => {
    const startIndex = (currentPage - 1) * reviewsPerPage;
    const endIndex = currentPage * reviewsPerPage;
    const reviewsToShow = reviewList.slice(startIndex, endIndex);

    return (
        <div className="flex-col">
            {reviewsToShow.map((review, index) => (
                <Review key={index} review={review} />
            ))}
        </div>
    );
};

export default ReviewComponent;
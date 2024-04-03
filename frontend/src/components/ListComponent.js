import ListItem from "./ListItem/ListItem";

const ListComponent = ({ itemList, itemsPerPage, currentPage }) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = currentPage * itemsPerPage;
    const itemsToShow = itemList.slice(startIndex, endIndex);
  
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {itemsToShow.map((item, index) => (
          <ListItem key={index} item={item} />
        ))}
      </div>
    );
};

export default ListComponent;
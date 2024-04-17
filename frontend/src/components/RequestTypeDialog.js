import { useNavigate } from "react-router-dom";
import lendPic from "../assets/images/lend.png";
import borrowPic from "../assets/images/borrow.png";

const RequestTypeDialog = ({onClose}) => {
  const navigate = useNavigate();

  return (
    <div className="flex z-10 fixed inset-0 items-center justify-center">
      <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto flex flex-col">
        <button className="flex font-medium" onClick={onClose}>Close</button>
        <div className="flex flex-row">
            <div className="flex flex-col items-center py-5">
                <img 
                    className="w-[50%] flex" 
                    src={lendPic}>
                </img>
                <button 
                    className="flex flex-row shadow bg-white rounded-md mt-5 mx-2 py-5 px-5 w-[75%] justify-center"
                    onClick={() => {navigate('/lending-request')}}>
                    Do you want to lend?
                </button>
            </div>

            <div className="flex flex-col items-center py-5">
                <img 
                    className="w-[50%] flex" 
                    src={borrowPic}>
                </img>
                <button 
                    className="flex flex-row shadow bg-white rounded-md mt-5 mx-2 py-5 px-5 w-[80%] justify-center"
                    onClick={() => {navigate('/borrowing-request')}}>
                    Do you want to borrow?
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default RequestTypeDialog;

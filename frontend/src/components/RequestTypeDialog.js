import { useNavigate } from "react-router-dom";
import lendPic from "../assets/images/lend.png";
import borrowPic from "../assets/images/borrow.png";

const RequestTypeDialog = ({ onClose }) => {
    const navigate = useNavigate();

    return (
        <>
            <div className="fixed inset-0 z-20 flex items-center justify-center">
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="w-[60%] h-1/2 bg-white p-6 rounded-xl shadow-2xl font-poppins mx-auto flex flex-col z-30">
                    <button className="flex font-medium" onClick={onClose}>Close</button>

                    <div className="flex flex-row">

                        <div className="flex flex-col items-center py-5" onClick={() => { navigate('/lender-request') }}>
                            <img className="w-[50%] flex cursor-pointer" alt="lend" src={lendPic}>
                            </img>
                            <button className="flex flex-row shadow bg-white rounded-md mt-5 mx-2 py-5 px-5 w-[75%] justify-center">
                                Looking to lend an item?
                            </button>
                        </div>

                        <div className="flex flex-col items-center py-5" onClick={() => { navigate('/borrower-request') }}>
                            <img className="w-[50%] flex cursor-pointer" alt="borrow" src={borrowPic}>
                            </img>
                            <button className="flex flex-row shadow bg-white rounded-md mt-5 mx-2 py-5 px-5 w-[80%] justify-center">
                                Looking to borrow an item?
                            </button>
                        </div>
                        
                    </div>

                </div>
            </div >
        </>
    );
};

export default RequestTypeDialog;

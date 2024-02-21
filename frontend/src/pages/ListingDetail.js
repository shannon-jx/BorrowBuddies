import skater from "../assets/images/skater.png";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { BsChat } from "react-icons/bs";
import { IoBagHandleOutline } from "react-icons/io5";

function ListingDetail() {
  return (
    <div className="flex flex-col min-h-screen">
      <span className="flex flex-row pl-5 pt-3 md:pl-10 md:pt-5">
        <IoIosArrowBack color="#A5A5A5" size={"1rem"} className="" />
        <p className="font-poppins text-[12px] md:ml-1">Listing</p>
      </span>
      <div className="flex flex-grow md:translate-y-[-10%] justify-center items-center flex-col md:flex-row">
        <div className="flex items-center justify-center md:-mr-10 xl:translate-x-[25%] lg:translate-x-[15%] md:translate-x-[6%]">
          <img className="w-1/2" src={skater} />
        </div>
        <div className="flex justify-center items-center w-[80%] md:pr-10 lg:pr-0">
          <div className="flex flex-col mt-5">
            <button className="w-[100px] bg-dark-turqoise inline-flex justify-center pt-1 pb-1 rounded-lg font-poppins text-[12px] text-white">
              Looking For
            </button>
            <p className="text-[24px] font-semibold font-poppins pt-5">
              Powerslide Next 125 Noir Skates
            </p>
            <p className="text-dark-blue font-poppins text-[16px]">
              $20-30/day
            </p>
            <p className="text-black font-poppins text-[14px] font-semibold pt-5">
              Description
            </p>
            <p className="text-black font-poppins font-regular text-[13px] pt-2 mb-5 md:w-[80%]">
              Looking for noir skates. no hongkong feet. Less than $30 a day,
              need for 2 days. Pm if have.
            </p>
            <hr className="md:w-[80%]"></hr>
            <div className="flex flex-row pt-2">
              <div className="flex flex-row">
                <VscWorkspaceTrusted
                  color="#B6B6B6"
                  size={"1rem"}
                  className="mt-[2px]"
                />
                <p className="pl-2 text-[12px]">Brand New</p>
              </div>
              <div className="flex flex-row ml-5">
                <CiLocationOn color="#B6B6B6" size={"1.2rem"} className="" />

                <p className="pl-1 text-[12px]">Tampines</p>
              </div>
            </div>
            <div className="flex flex-row w-full">
              <div>
                <button className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-5 pr-5 md:pl-10 md:pr-10">
                  <BsChat
                    color="#252B42"
                    size={"1rem"}
                    className="mr-2 mt-[2px]"
                  />
                  Chat
                </button>
              </div>
              <div className="flex flex-row mt-7 border border-2 border-dark-blue rounded-[20px] ml-5">
                <input
                  type="text"
                  className="w-full sm:w-auto outline-none font-poppins text-[14px] ml-3"
                />
                <button className="pb-1.5 pt-1.5 pr-4 pl-4 bg-dark-blue rounded-r-[20px]">
                  <span className="flex flex-row">
                    <IoBagHandleOutline
                      color="#FFFFFF"
                      size={"1rem"}
                      className="mt-[2px] hidden md:block"
                    />
                    <p className="text-[14px] md:ml-2 text-white font-semibold font-poppins">
                      Offer
                    </p>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListingDetail;

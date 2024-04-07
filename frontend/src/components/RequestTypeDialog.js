import { useNavigate } from "react-router-dom";

const RequestTypeDialog = () => {
    const navigate = useNavigate();
  
    return (
        <div className="dialog-backdrop">
          <div className="dialog">
            <h2>Select Request Type</h2>
            <button onClick={() => {
              navigate('/lending-request');
            }}>Create Lending Request</button>
            <button onClick={() => {
              navigate('/borrowing-request');
            }}>Create Borrowing Request</button>
          </div>
        </div>
      );
  };
  
  export default RequestTypeDialog;
  

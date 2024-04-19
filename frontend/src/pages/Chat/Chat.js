import "./Chat.css";
import Nav from "../../components/Nav";
import Sidebar from "./components/SideBar";
import NavBar from "./components/NavBar";
import ChatBox from "./components/ChatBox";

const Chat = () => {

    return (
        <div>
            <div className="flex flex-col">
                <div className="sticky top-0 z-50">
                    <Nav />
                </div>
            </div>

            <div className="App-chat mt-[75px]">
                <Sidebar />
                <div className="main-content overflow-y-auto">
                    <NavBar />
                    <ChatBox />
                </div>
            </div>
        </div>
    );
}

export default Chat;
import { AuthContext } from "../../context/AuthContext"
import { useAuth } from "../../context/AuthContext";

function Home() {
    const { user } = useAuth();
    console.log(user);

    return (
        <div>
        <h1>Home</h1>
        </div>
    );
}

export default Home;
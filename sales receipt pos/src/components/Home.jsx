
import { Link } from "react-router-dom";

function Home() {
    return (
    <div className="home">
        <h1>Sales Receipt POS App</h1>
        <p>A simple point-of-sale application to manage sales receipts.</p>
        <Link to="/pos">
            <button>Get Started</button>
        </Link>
    </div>
    );
}

export default Home;
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div>
            <header>
                <h1>Wich Element Are you?</h1>
                <p>(based on completely random things)</p>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/quiz">Quiz</Link>
                </nav>
            </header>
        </div>
    )
}
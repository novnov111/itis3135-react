// Header: same as components/header.html on the regular site.
// The first nav is shortened to the four React pages; the second nav links
// back to the other sites on the regular course site.
import { Link } from "react-router-dom";

const COURSE_SITE = "https://novnov111.github.io/mmerino4.github.io/itis3135/";

export default function Header() {
    return (
        <header>
            <h1>Michael Merino's Midnight Mustang | ITIS3135</h1>

            <img id="header-img" src="/images/favicon.png" alt="Midnight Mustang logo" width="64" />

            <p><em>Cruising the Digital Highway</em></p>

            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/introduction">Introduction</Link> |{" "}
                <Link to="/contract">Contract</Link> |{" "}
                <Link to="/about">About</Link>
            </nav>

            <nav>
                <a href={COURSE_SITE + "stuff/MY%20crappy_PagE_%26%26.htm"}>CRAPpy Page</a> |{" "}
                <a href={COURSE_SITE + "michaelmerinodesigns.com/"}>Michael Designs</a> |{" "}
                <a href={COURSE_SITE + "hobby/index.html"}>Hobby</a> |{" "}
                <a href={COURSE_SITE + "midnightmustang/index.html"}>Midnight Mustang</a> |{" "}
                <Link to="/">React3</Link>
            </nav>
        </header>
    );
}

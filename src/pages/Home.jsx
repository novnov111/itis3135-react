// Home page: same content as index.html on the regular site.
import usePageTitle from "../usePageTitle.js";

export default function Home() {
    usePageTitle("Home Page");

    return (
        <>
            <main>
                <h2>Home Page</h2>

                {/* feature-photo gives the home page's featured image its own styling. */}
                <figure className="feature-photo">
                    <img src="/images/me-and-deer.jpg" alt="Michael Merino with a deer" />
                </figure>

                <h3>Welcome</h3>

                <p>
                    Welcome to my ITIS3135 course website. This site serves as the
                    home for this course.
                </p>
            </main>

            <hr />
        </>
    );
}

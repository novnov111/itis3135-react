// About page: same content as about.html on the regular site
// (that page has no <hr> before the footer, so this one doesn't either).
import usePageTitle from "../usePageTitle.js";

export default function About() {
    usePageTitle("About");

    return (
        <main>
            <h2>About</h2>

            {/* feature-photo styles this photo separately from other images. */}
            <figure className="feature-photo">
                <img src="/images/me-and-deer.jpg" alt="Michael Merino with a deer" />
            </figure>

            <p>
                This page is built in part to demonstrate my work for the
                UNC Charlotte course ITIS3135 - Front-End Web Application
                Development, taught by Mr. von Briesen. Additional information
                about the course can be found on the{" "}
                <a href="https://divonbriesen.github.io/teaching/itis3135/">
                    ITIS3135 course website
                </a>.
            </p>

            <p>
                This course provides students with relevant experience in
                front-end web application development by building multiple
                websites using a variety of tools, techniques, and web
                development standards.
            </p>

            <h3>Tools Used in the Course</h3>

            <ul>
                <li>VS Code</li>
                <li>Emmet within VS Code</li>
                <li>SFTP via FileZilla</li>
                <li>Git via GitHub Desktop and GitHub.com</li>
                <li>Various browser tools</li>
                <li>The Accumulus Validator</li>
            </ul>

            <h3>The Sites Students Will Build, and Which This Page Links To, Should Include:</h3>

            <ul>
                <li>A personal home portfolio</li>
                <li>This course site</li>
                <li>A fictitious or aspirational design firm site</li>
                <li>A Crappy Page demonstrating poor web design practices</li>
                <li>A whimsical product company</li>
                <li>A student, colleague, or peer management tool</li>
                <li>A client project website</li>
            </ul>
        </main>
    );
}

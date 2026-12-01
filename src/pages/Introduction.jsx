// Introduction page: same content as introduction.html on the regular site.
import usePageTitle from "../usePageTitle.js";

export default function Introduction() {
    usePageTitle("Michael Merino: Introduction");

    return (
        <>
            <main>
                <h2>Michael Merino: Introduction</h2>

                <h6>Michael 'Mike' Merino | Midnight Mustang</h6>

                <figure>
                    <img src="/images/me-in-brazil.jpg" alt="Michael in Brazil" />
                    <figcaption>Michael Merino in Brazil</figcaption>
                </figure>

                <p>
                    My name is Michael, this is my third semester at UNCC.
                    I have multiple hobbies but I can never master any of them.
                    During my free time I like to work on my car, play chess, and finish my homework.
                </p>

                <ul>
                    <li>Personal Background: I was born in California but grew up in NC since I was a little kid.</li>
                    <li>Professional Background: I used to be a Marine.</li>
                    <li>Academic Background: Computer Science, projected graduation date 2027</li>
                    <li>Primary Work Computer (type, OS, and version):Dell Spectre XP</li>
                    <li>Primary Work Location: In my apartment or VA lounge </li>
                    <li>Alternate Computer &amp; Location: Costume old PC I built</li>
                    <li>Courses I'm Taking, &amp; Why:
                        <ol>
                            <li>ITSC3200 - Intro to info security &amp; Priv: This is a class requirement but i always had a big interest in how security in computers works.</li>
                            <li>ITSC3130 - Human-Centered Computing: Course requirement</li>
                            <li>ITSC2600 - CS Program, Identity, Career: Course requirement </li>
                            <li>STAT1120 - Elements of stat: Course requirement</li>
                            <li>ITSC3135 - Front-End Web App Development: This is a very interesting class for me. I am excited to understand a bit more how websites work because we interact with them everyday.</li>
                        </ol>
                    </li>
                </ul>

                <blockquote>
                    I have multiple hobbies but I can never master any of them.
                </blockquote>

                <p>
                    - Michael Merino
                </p>
            </main>

            <hr />
        </>
    );
}

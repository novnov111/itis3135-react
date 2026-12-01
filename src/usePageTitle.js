// usePageTitle: sets the browser tab title the same way the regular site does:
// "Michael Merino's Midnight Mustang | ITIS3135 | <page h2>".
import { useEffect } from "react";

const SITE_NAME = "Michael Merino's Midnight Mustang | ITIS3135";

export default function usePageTitle(pageName) {
    useEffect(() => {
        document.title = SITE_NAME + " | " + pageName;
    }, [pageName]);
}

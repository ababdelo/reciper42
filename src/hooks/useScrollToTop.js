import { useEffect, useRef, useState } from "react";

export default function useScrollToTop(threshold = 300) {
    const targetRef = useRef(null);
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShowScrollTop(window.scrollY > threshold);

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);

    const scrollToTop = () => {
        targetRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return { targetRef, showScrollTop, scrollToTop };
}

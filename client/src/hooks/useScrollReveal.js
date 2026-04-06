import { useEffect } from 'react';

const useScrollReveal = () => {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        // Observe all elements with scroll-reveal or scroll-3d classes
        const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-3d');
        revealElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);
};

export default useScrollReveal;

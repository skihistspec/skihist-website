import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Projects from "../components/Projects";
import QuoteForm from "../components/QuoteForm";
import Contact from "../components/Contact";

export default function Home() {
    return (
        <div className="min-h-screen">
            <style>
                {`
                    :root {
                        --sage-50: #f6f7f6;
                        --sage-100: #e8eae7;
                        --sage-600: #6b7c5a;
                        --sage-700: #5a6b49;
                    }
                    
                    .text-sage-600 { color: var(--sage-600); }
                    .text-sage-700 { color: var(--sage-700); }
                    .bg-sage-50 { background-color: var(--sage-50); }
                    .bg-sage-100 { background-color: var(--sage-100); }
                    .bg-sage-600 { background-color: var(--sage-600); }
                    .bg-sage-700 { background-color: var(--sage-700); }
                    .border-sage-600 { border-color: var(--sage-600); }
                    .hover\\:bg-sage-50:hover { background-color: var(--sage-50); }
                    .hover\\:bg-sage-700:hover { background-color: var(--sage-700); }
                    
                    html { scroll-behavior: smooth; }
                    
                    * {
                        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    }
                `}
            </style>
            
            <Header />
            <Hero />
            <Services />
            <Projects />
            <QuoteForm />
            <Contact />
        </div>
    );
}
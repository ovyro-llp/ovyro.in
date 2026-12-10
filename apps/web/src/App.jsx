import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage.jsx';
import WhatDoWeMeanPage from './pages/WhatDoWeMeanPage.jsx';
import TestimonialsPage from './pages/TestimonialsPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsOfServicePage from './pages/TermsOfServicePage.jsx';
import BookingModal from './components/BookingModal.jsx';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <BookingModal />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/what-do-we-mean" element={<WhatDoWeMeanPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            </Routes>
        </Router>
    );
}

export default App;
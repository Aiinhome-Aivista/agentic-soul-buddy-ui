import React, { lazy, Suspense, useContext, useState } from 'react'
import { Route, Routes, useNavigate, useLocation } from 'react-router-dom'
import { Context } from '../helper/Context'
import GoogleAnalyticsTracker from '../helper/GoogleAnalyticsTracker'

// Lazy load Route Pages
const IntroPage = lazy(() => import('../../pages/IntroPage'))
const Home = lazy(() => import('../../pages/Home'))
const LoginLogoutIcon = lazy(() => import('../../components/LoginLogoutIcon'))
const Questionnaire = lazy(() => import('../../pages/Questionnaire/Questionnaire'))

// Lazy load Modals
const DisclaimerModal = lazy(() => import('../modal/DisclaimerModal'))
const ContactModal = lazy(() => import('../modal/ContactModal'))
const WellBeingProfile = lazy(() => import('../modal/WellBeingProfile'))
const TermsModal = lazy(() => import('../modal/TermsModal'))
const FaqModal = lazy(() => import('../modal/FaqModal'))
const SignupModal2 = lazy(() => import('../modal/signupafterquestions'))

// Lazy load Legal Pages
const PrivacyPolicy = lazy(() => import('../../pages/legal/PrivacyPolicy'))
const CookiePolicy = lazy(() => import('../../pages/legal/CookiePolicy'))
const SubscriptionPolicy = lazy(() => import('../../pages/legal/SubscriptionPolicy'))
const TermsOfUse = lazy(() => import('../../pages/legal/TermsOfUse'))
const SubscriptionPlansLegal = lazy(() => import('../../pages/legal/SubscriptionPlansLegal'))

// Lazy load Support Pages
const ContactPage = lazy(() => import('../../pages/support/ContactPage'))
const SubscriptionPage = lazy(() => import('../../pages/SubscriptionPage'))
const PaymentPage = lazy(() => import('../../pages/PaymentPage'))
const ReceiptPage = lazy(() => import('../../pages/ReceiptPage'))
const TransactionsPage = lazy(() => import('../../pages/TransactionsPage'))

// Lazy load Community / Blog Pages
const Blog = lazy(() => import('../../pages/blog/BlogAll'))
const BlogDetails = lazy(() => import('../../pages/blog/components/BlogDetails'))
const NotFound = lazy(() => import('../../pages/NotFound'))


const DisclaimerWrapper = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showSignup, setShowSignup] = useState(false);

    // answers passed from Questionnaire
    const answers = location.state?.answers;

    const handleConfirm = () => {
        setShowSignup(true);
    };

    const handleSignupSuccess = () => {
        navigate('/subscription', { state: { isNewSignup: true } });
    };

    if (showSignup) {
        return <SignupModal2 OnClose={() => navigate('/')} onSuccess={handleSignupSuccess} answers={answers} />;
    }

    return <DisclaimerModal OnClose={() => navigate(-1)} onConfirm={handleConfirm} />;
};

const TermsWrapper = () => {
    const navigate = useNavigate();
    return <TermsModal onClose={() => navigate(-1)} />;
};

function Index() {
    const { contactModal, profileModal, setProfileModal, faqModal, setFaqModal } = useContext(Context);
    return (
        <>
            <GoogleAnalyticsTracker />
            <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
                <Routes>
                    <Route path="/" element={<IntroPage />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/wave" element={<LoginLogoutIcon />} />
                    <Route path="/questionnaire" element={<Questionnaire />} />
                    <Route path="/disclaimer" element={<DisclaimerWrapper />} />
                    <Route path="/terms" element={<TermsWrapper />} />

                    {/* Legal Pages */}
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-of-use" element={<TermsOfUse />} />
                    <Route path="/cookie-policy" element={<CookiePolicy />} />
                    <Route path="/subscription-policy" element={<SubscriptionPolicy />} />
                    <Route path="/pricing" element={<SubscriptionPlansLegal />} />

                    {/* Support Pages */}
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/subscription" element={<SubscriptionPage />} />
                    <Route path="/payment" element={<PaymentPage />} />
                    <Route path="/receipt" element={<ReceiptPage />} />
                    <Route path="/transactions" element={<TransactionsPage />} />
                    {/* community or blog pages */}
                    <Route path="/blog/all" element={<Blog />} />
                    <Route path="/blog/:title" element={<BlogDetails />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
                {contactModal && <ContactModal />}
                {profileModal && <WellBeingProfile onClose={() => setProfileModal(false)} />}
                {faqModal && <FaqModal onClose={() => setFaqModal(false)} />}
            </Suspense>
        </>
    )
}

export default Index
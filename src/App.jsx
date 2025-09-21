import { Routes, Route } from "react-router-dom";
import { LandingPageImg, Header } from "./LandingPage";
import Banner from "./components/Banner";
import SearchNav from "./components/SearchNav";
import FeaturedListings from "./components/FeaturedListings";
import BrowseOptions from "./components/BrowseOptions";
import Footer from "./components/layout/Footer";
import SignIn from "./components/SignIn";
import OtpInput from "./components/OTP";
import OtpDisplay from "./components/OtpDisplay";
import Dashboardreturn from "./Dashboardreturn";
import PasswordResetSuccess from "./components/Reset password";
import ResetPassword from "./components/ResetPassword2";
import ResetPassword3 from "./components/resetpassword3";
import VerifyEmail from "./components/verifyemail";
import AboutUs from "./components/AboutUs";
import SearchError from "./components/Searcherror";
import ProfileDashboard from "./components/profile";
import SecuritySettings from "./components/Securitypage";
import ListProperty from "./components/ListProperty";
import StatisticsOverview from "./components/StatisticsReview";
import ListPage from "./components/listpage";
import PropertyForm from "./components/properlisting";
import SavedHousesDashboard from "./components/clientdashboard";
import AdminDashboard from "./components/admindashboard";
import CreateAccount from "./components/signup";
import PropertyDetails from "./components/propertydeatils";
import SearchResults, { SearchProvider } from "./components/searchcontext";

export default function App() {
  return (
    <SearchProvider>
      <Routes>
        <Route path="/" element={
          <div>
            <Header />
            <LandingPageImg />
            <Banner />
            <SearchNav />
            <FeaturedListings />
            <BrowseOptions />
            <Footer />
          </div>
        } />

        <Route path="/signIn" element={<SignIn />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/OTP" element={<OtpInput />} />
        <Route path="/OTPDisplay" element={<OtpDisplay />} />
        <Route path="/Dashboard" element={<Dashboardreturn />} />
        <Route path="/passwordreset" element={<PasswordResetSuccess />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/resetpassword3" element={<ResetPassword3 />} />
        <Route path="/verifymail" element={<VerifyEmail />} />
        <Route path="/profile" element={<ProfileDashboard />} />
        <Route path="/securitysettings" element={<SecuritySettings />} />
        <Route path="/propertylisting" element={<PropertyForm />} />
        <Route path="/clientdashboard" element={<SavedHousesDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/searchcontext" element={<SearchResults />} />
        <Route path="/listpage" element={
          <div>
            <ListPage />
            < Footer />
          </div>
        } />
        <Route path="/listproperty" element={
          <div>
            <Header />
            <ListProperty />
            <Footer />
          </div>
        } />
        <Route path="/aboutus" element={
          <div>
            <AboutUs />
            <Footer />
          </div>
        } />
        <Route path="/searcherror" element={
          <div>
            <Header />
            <LandingPageImg />
            <Banner />
            <SearchNav />
            <SearchError />
            <Footer />
          </div>
        } />
        <Route path="/statisticsoverview" element={<StatisticsOverview />} />
        <Route path="/propertydetails" element={<PropertyDetails />} />

      </Routes>
    </SearchProvider>
  );
}

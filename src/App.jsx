import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import AppMapContainer from "./components/AppMapContainer/AppMapContainer";
import Home from "./components/Home/Home";
import PrivacyPolicyContainer from "./components/PrivacyPolicyContainer/PrivacyPolicyContainer";
import TermsAndConditions from "./components/TermsAndConditions/TermsAndConditions";
import HomeMapStart from "./components/Home/HomeMapStart/HomeMapStart";

import HomePage from "./components/Home/HomeAppStart/homepage/Homepage";
import HomeAppStart from "./components/Home/HomeAppStart/HomeAppStart";
import DiscoverFeed from "./components/Home/HomeAppStart/discoverfeed/DiscoverFeed";

import SavedItems from "./components/Home/HomeAppStart/saveditems/SavedItems";
import Settings from "./components/Home/HomeAppStart/settings/Settings";

import { Helmet } from "react-helmet-async";

import "./App.css";
import ErrorPage from "./components/ErrorPage/ErrorPage";
function App() {
  posthog.capture("app_open");

  // this is only for mobile screens
  const [activeMenu, setActiveMenu] = useState("/");

  const [isMobile, setIsMobile] = useState(window.innerWidth < 450);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 450);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="app-container__wrapper">
      <Helmet>
        <title>Hotspots NZ - Deals - New Zealand Food Spots</title>
        <meta
          name="description"
          content="Find food places that have cheap food and cheap coffee in Auckland New Zealand. Updated daily on Hotspots."
        />
      </Helmet>

      <Routes>
        {/* <Route path="/" element={<Home />} /> */}

        {/* {isMobile ? (
          <Route
            path="/"
            element={
              <HomeAppStart
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
              />
            }
          >
            <Route
              index
              element={
                <HomePage
                  activeMenu={activeMenu}
                  setActiveMenu={setActiveMenu}
                />
              }
            />
            <Route path="discoverFeed" element={<DiscoverFeed />} />
            <Route path="map" element={<HomeMapStart />} />
            <Route path="savedItems" element={<SavedItems />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        ) : (
          <>
            <Route path="/" element={<Home />} />
            <Route path="map" element={<HomeMapStart />} />
          </>
        )} */}

        {/* <Route path="/app" element={<HomeAppStart />} /> */}
        <Route path="/" element={<ErrorPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyContainer />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Routes>
    </div>
  );
}

export default App;

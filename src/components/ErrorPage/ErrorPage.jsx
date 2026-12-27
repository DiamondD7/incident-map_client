import React from "react";
import { WarningIcon } from "@phosphor-icons/react";
import HotspotsLogo from "../../assets/hotspots-logo-transparent.png";

import "../../styles/errorpagestyles.css";
const ErrorPage = () => {
  return (
    <>
      <div className="error-page__wrapper">
        <img
          style={{ width: "100px", padding: "5px", paddingTop: "100px" }}
          src={HotspotsLogo}
          alt="hotspots-logo"
        />
        <div style={{ paddingTop: "50px" }}>
          <WarningIcon size={48} weight="fill" color="#FA6737" />
          <h1>Oops! Something's not quite right...</h1>
        </div>
        <h3 style={{ color: "#FA6737", paddingTop: "10px" }}>
          We will be back soon!
        </h3>
        <div style={{ padding: "20px" }}>
          <p style={{ color: "#696969" }}>
            Hotspots is temporarily unavailable while we resolve a technical
            issue. We are working hard to restore our services.
          </p>
          <p style={{ color: "#696969" }}>
            Thank you for your patience and understanding.{" "}
          </p>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;

import React from "react";

const DonationEmbed = () => {
  return (
    <div className="mt-24">
      <div style={{ position: "relative", overflow: "hidden", width: "100%", paddingTop: "120px" }}>
        <iframe
          title="Donation form powered by Zeffy"
          style={{ position: "absolute", border: 0, top: 0, left: 0, bottom: 0, right: 0, width: "100%", height: "120px" }}
          src="https://www.zeffy.com/embed/thermometer/1e4e4d45-d62f-43a6-be75-cc284aad9d33"
          allowTransparency="true"
        ></iframe>
      </div>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          height: "100vh",
          width: "100%",
        }}
      >
        <iframe
          title="Donation form powered by Zeffy"
          style={{
            position: "absolute",
            border: 0,
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            width: "100%",
            height: "100%",
          }}
          src="https://www.zeffy.com/embed/donation-form/1e4e4d45-d62f-43a6-be75-cc284aad9d33"
          allowPaymentRequest
          allowTransparency="true"
        ></iframe>
      </div>
    </div>
  );
};

export default DonationEmbed;
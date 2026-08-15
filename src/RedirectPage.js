import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { shortUrl } = useParams();
  useEffect(() => {

      window.location.href = `http://localhost:5000/${shortUrl}`;
    

  }, [shortUrl]);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor:"#ffefe1" }}>
      <div>
        <p>Redirecting to original URL...</p>
      </div>
    </div>
  );
};

export default RedirectPage;

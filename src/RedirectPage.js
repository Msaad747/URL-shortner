import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { shortUrl } = useParams();
  useEffect(() => {

      window.location.href = `https://url-shortner-mauve-tau.vercel.app/api/${shortUrl}`;
    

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

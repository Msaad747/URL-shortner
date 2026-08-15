import "./App.css";
import RedirectPage from "./RedirectPage";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    // clearTimeout();
    e.preventDefault();
    const response = await fetch(
  "https://https://url-shortner-backend.netlify.app/api/",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ org_URL: url }),
  }
);

if (!response.ok) {
  const text = await response.text();
  console.log("Server response:", text);
  throw new Error(`HTTP ${response.status}`);
}

// const data = await response.json();
    const data = await response.json();
    if (data.error) {
      setError(data.error);
      setTimeout(() => {
        setError(null);
      }, 3000);
      return;
    }
    setShortUrl(data.short_URL);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="container">
            <div className="form">

              <input
                type="text"
                className="input"
                id="input"
                placeholder="Enter URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                />
              <button type="submit" className="btn" onClick={handleSubmit} disabled={url?false:true}>Shorten URL</button>
                </div>

            <div>Shortened URL: <a href={`http://localhost:5000/${shortUrl}`} id="anchor" target="__blank">{shortUrl?`https://url-shortner-backend.netlify.app/api/${shortUrl}`:""}</a></div>
            <div style={{display:`${error?"block":"none"}`,}}>Error: {error}</div>
          </div>
        }
      />

      <Route path="/:shortUrl" element={<RedirectPage />} />
    </Routes>
  );
}

export default App;

import { useState } from "react";

export default function HomePage() {
  const [selected, setSelected] = useState("reels");
  const whatsappNumber = "919564395355";

  const handleOrder = (service) => {
    const message = `Hello, I want to order: ${service}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div style={{background:"#000",color:"#fff",minHeight:"100vh",padding:"20px"}}>
      <h1 style={{textAlign:"center"}}>FourX Media</h1>

      <div style={{textAlign:"center",marginBottom:"20px"}}>
        <button onClick={() => setSelected("reels")}>Reels</button>
        <button onClick={() => setSelected("thumbnails")}>Thumbnails</button>
      </div>

      {selected === "reels" && (
        <div>
          <p>Basic Reel - ₹199</p>
          <button onClick={() => handleOrder("Basic Reel - ₹199")}>Order</button>
        </div>
      )}

      {selected === "thumbnails" && (
        <div>
          <p>Thumbnail - ₹99</p>
          <button onClick={() => handleOrder("Thumbnail - ₹99")}>Order</button>
        </div>
      )}

      <h2>Contact</h2>
      <p>WhatsApp: +91 9564395355</p>
      <p>Email: fourxmedia4@gmail.com</p>
    </div>
  );
}

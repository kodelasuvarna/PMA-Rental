import React, { useEffect, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
// import  from "react-router-dom";
const Home = () => {
  // const [slideIndex, setSlideIndex] = useState(0);
  const [owners, setOwners] = useState([]);
  const [properties, setProperties] = useState([]);
  const [ownerProperties, setOwnerProperties] = useState([]);

  // const images = ["/image1.jpeg", "/image2.jpeg", "/image3.webp"];

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setSlideIndex((prev) => (prev + 1) % images.length);
  //   }, 3000);
  //   return () => clearInterval(interval);
  // }, []);
  useEffect(() => {
    fetch("http://localhost:5000/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setOwners(data.recentOwners || []);
        setProperties(data.recentProperties || []);
        setOwnerProperties(data.ownerProperties || []);
      })
      .catch(console.error);
  }, []);

  // const nextSlide = (n) => {
  //   setSlideIndex((prev) => (prev + n + images.length) % images.length);
  // };

  return (
    <div>
      <div style={{ padding: "20px" }}>
        <h2 style={{ textAlign: "center" }}>
          Welcome to Property Management App
        </h2>
      </div>

      {/* <div className="slideshow-container">
        {images.map((img, i) => (
          <div
            className="slide"
            style={{ display: slideIndex === i ? "block" : "none" }}
            key={i}
          >
            <img src={img} alt={`Slide ${i + 1}`} />
          </div>
        ))}
        
      </div> */}
      <div className="summary-grid">
        <div className="summary-card">
          <h2>{owners.length}</h2>
          <p>Total Owners</p>
        </div>

        <div className="summary-card">
          <h2>{properties.length}</h2>
          <p>Recent Properties</p>
        </div>

        <div className="summary-card">
          <h2>{ownerProperties.length}</h2>
          <p>Owner Relations</p>
        </div>

        <div className="summary-card">
          <h2>🏠</h2>
          <p>Property Management</p>
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Owners</h3>

            <Link to="/owners/OwnersList">View all</Link>
          </div>

          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {owners.map((o) => (
                <tr key={o.owner_code}>
                  <td>{`OW${String(o.owner_code).padStart(5, "0")}`}</td>
                  <td>{o.owner_name}</td>
                  <td>{o.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Properties */}

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Properties</h3>

            <Link to="/property/ListProperty">View all</Link>
          </div>

          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Owner</th>
                <th>Type</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {properties.map((p) => (
                <tr key={p.property_code}>
                  <td>{p.property_code}</td>
                  <td>{p.name}</td>
                  <td>{p.owner_name}</td>
                  <td>{p.property_type}</td>
                  <td>{p.city}</td>
                  <td>{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Owners & Properties */}

        <div className="dashboard-card full">
          <div className="card-header">
            <h3>Owners & Properties</h3>

            <Link to="/owners/OwnersList">Manage owners</Link>
          </div>

          <table>
            <thead>
              <tr>
                <th>Owner</th>
                <th>Email</th>
                <th>Properties</th>
              </tr>
            </thead>

            <tbody>
              {ownerProperties.map((o) => (
                <tr key={o.owner_code}>
                  <td>
                    {`OW${String(o.owner_code).padStart(5, "0")}`}
                    <br />
                    {o.owner_name}
                  </td>
                  <td>{o.email}</td>
                  <td>{o.properties || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;

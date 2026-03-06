import { useEffect } from "react";
import Searchbar from "../../component/searchbar/Searchbar";
import "./HomePage.scss";

const images = [
  "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
  "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
  "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
  "https://images.pexels.com/photos/276625/pexels-photo-276625.jpeg",
  "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg",
  // "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
  "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg",
  "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
];

function HomePage() {
  return (
    <div className="homePage">
      <div className="leftSide">
        <div className="wrapper">
          <div className="title-box">
            <h1 className="title">
              Your dream home starts here — <br />
              find the best real estate
            </h1>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged.
            </p>
          </div>
          <div className="logo">
            <span className="firstChild">Elysian</span>
            <span className="secondChild">Estates</span>
          </div>
          <Searchbar />
          <div className="boxes">
            <div className="box">
              <h1>16+</h1>
              <h2>Years of Experience</h2>
            </div>
            <div className="box">
              <h1>200</h1>
              <h2>Award Gained</h2>
            </div>
            <div className="box">
              <h1>1200+</h1>
              <h2>Property Ready</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="rightSide">
        {/* Right Side */}
        {/* <div class="hexagon-border">
          <div class="hexagon">
            <img
              src="https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg"
              alt=""
            />
          </div>
        </div> */}
        <div className="hexagon-box">
          {images.map((image) => (
            <div className="hexagon-popup" key={image}>
              <div className="hexagon-content">
                <img src={image} alt="" />
              </div>
            </div>
          ))}

          {/* <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div>
          <div className="hexagon-popup">
            <div className="hexagon-content">
              <h3>Property Title</h3>
              <p>Some details about this property...</p>
              <button>View More</button>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default HomePage;

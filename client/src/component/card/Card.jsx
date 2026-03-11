import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { FaRulerCombined } from "react-icons/fa";
import { IoBedOutline } from "react-icons/io5";
import { GiBathtub } from "react-icons/gi";
import { IoBookmarkOutline } from "react-icons/io5";
import { BsBookmark } from "react-icons/bs";
import { LuMessageSquareText } from "react-icons/lu";
import { CiTempHigh } from "react-icons/ci";
import { MdOutlineLocalLaundryService } from "react-icons/md";
import { FiCloudSnow } from "react-icons/fi";
import { BiDollar } from "react-icons/bi";
import { MdOutlineLocationOn } from "react-icons/md";

import "./Card.scss";

function Card({ item }) {
  return (
    <div className="card">
      <Link to={`/${item.id}`} className="imageContainer">
        <div className="feature-card">
          <img src={item.img} alt="" />
          {/* <div class="overlay" /> */}
        </div>
        {/* <img src={item.img} alt="" />
        <div class="overlay"></div>

        <div class="vertical-text">
          <span class="big">{item.bedroom} bedroom</span>
          <span class="small">{item.sqft} Square Feet</span>
        </div> */}
      </Link>

      <div className="textContainer">
        <div className="title">
          <h2>
            <Link to={`/${item.id}`}>{item.title}</Link>
          </h2>
        </div>
        <div className="addressContainer">
          <p className="address">
            <MdOutlineLocationOn />
            <span>{item.address}</span>
          </p>
        </div>
        <div className="features">
          <div className="detail">
            <BiDollar className="icon" />
            <span className="price"> {item.price}</span>
          </div>

          <div className="detail">
            <FaRulerCombined className="icon" />
            <span>{item.sqft}</span>
          </div>

          <div className="detail">
            <FaHome className="icon" />
            <span>{item.property}</span>
          </div>

          <div className="detail">
            <FiCloudSnow className="icon" />
            <span>{item.ac}</span>
          </div>

          <div className="detail">
            <CiTempHigh className="icon" />
            <span>{item.heating}</span>
          </div>

          <div className="detail">
            <MdOutlineLocalLaundryService className="icon" />
            <span>{item.laundry}</span>
          </div>

          <div className="detail">
            <IoBedOutline className="icon" />
            <span>{item.bedroom} bedroom</span>
          </div>

          <div className="detail">
            <GiBathtub className="icon" />
            <span>{item.bathroom} bathroom</span>
          </div>
        </div>

        <div className="icons">
          <div className="icon">
            <IoBookmarkOutline className="book" />
          </div>
          <div className="icon">
            <LuMessageSquareText />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;

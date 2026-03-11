import { MapContainer, TileLayer } from "react-leaflet";
import Pin from "../pin/Pin";
import "leaflet/dist/leaflet.css";

import "./Map.scss";

function Map({ items }) {
  return (
    <MapContainer
      center={[43.6548, -79.3884]}
      zoom={12}
      scrollWheelZoom={false}
      className="map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {items.map((item) => (
        <Pin key={item} item={item} />
      ))}
    </MapContainer>
  );
}

export default Map;

import { useState, Fragment, useRef } from "react";
import { createRoot } from "react-dom/client";
import { htmlStyle} from "./styles.js";

function SideBar() {
  return (
    <div className="side-bar">
      <h3 className="logo">IP</h3>
    </div>
  );
}

function TitleBar() {
  return (
    <div className="title-bar">
      <span> Image Picker App</span>
    </div>
  );
}

function TipElement({ num }) {
  return (
    <div className="tip">
      <h3>
        {" "}
        We found {num} image{num > 1 ? "s" : ""} on this page ! Click on an
        image to download
      </h3>
    </div>
  );
}

function ImagesGalery({ imagesDONList }) {
  const dowloadLinkRef = useRef([]);
  const handleClick = (i) => {
    dowloadLinkRef.current[i].click();
  };
  return (
    <div className="galery">
      {imagesDONList.map((img, i) => (
        <div key={`item-${i}`} className="image-item">
          <img src={img.src} onClick={() => handleClick(i)}></img>
          <a
            href={img.src}
            download={img.alt || `Image ${i + 1}`}
            target="blank"
            ref={(el) => (dowloadLinkRef.current[i] = el)}
          ></a>
          <span>{img.alt || `Image ${i + 1}`}</span>
        </div>
      ))}
    </div>
  );
}

function MainFrame({ images }) {
  return (
    <div className="main">
      <TitleBar></TitleBar>
      {images && (
        <Fragment>
          <TipElement num={images.length}></TipElement>
          <ImagesGalery imagesDONList={images}></ImagesGalery>
        </Fragment>
      )}
    </div>
  );
}

function ImagePickerApp() {
  const [images, setImages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setImages(document.querySelectorAll("img"));
    setIsOpen(!isOpen);
  };

  return (
    <div className="app">
      {isOpen && (
        <div className="picker-app">
          <SideBar></SideBar>
          <MainFrame images={[...images]}></MainFrame>
        </div>
      )}
      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}></div>
      )}
      <button className="start-btn" onClick={handleClick}>
        {!isOpen ? "Open app" : "Close app"}
      </button>
    </div>
  );
}

const root = document.createElement("div");
const style = document.createElement("style");

style.innerHTML = htmlStyle;
document.head.appendChild(style);
document.body.appendChild(root);
createRoot(root).render(<ImagePickerApp />);
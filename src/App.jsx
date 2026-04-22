import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [message, setMessaage] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          "https://image-upload-backend-teal.vercel.app/images",
        );
        if (response.data) {
          setImages(response.data);
        } else {
          setImages("No images yet");
        }
      } catch (error) {
        console.error(error);
        setMessaage("Failed to load images");
      }
    };
    fetchImages();
  }, []);

  const handleImageUpload = (event) => {
    setImage(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!image) {
      setMessaage("Please select an image to upload");
      return;
    }
    console.log(image);

    const formData = new FormData();
    formData.append("image", image);
    console.log(formData);

    try {
      const response = await axios.post(
        "https://image-upload-backend-teal.vercel.app/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setUploadedImageUrl(response.data.imageUrl);
      setMessaage("Image Uploaded Successfully");
    } catch (error) {
      console.error(error);
      setMessaage("Image Upload Failed.");
    }
  };
  return (
    <>
      <div>
        <h2>Image Uploader</h2>
        <input type="file" onChange={handleImageUpload} />
        <button onClick={handleUpload}>Upload</button>
        <br />
        <p>{message}</p>

        <div>
          {uploadedImageUrl && (
            <div>
              <h3>Uploaded Image: </h3>
              <img src={uploadedImageUrl} alt="Uploaded Image"  style={{ maxWidth: "500px", height: "100px", margin: "10px" }}/>
            </div>
          )}
        </div>

        <div>
          <h3>All uploaded Images</h3>
          {images.length > 0 ? (
            images.map((img, index) => (
              <img
                src={img.imageUrl}
                alt={`Image${index}`}
                key={`Image${index}`}
                style={{ maxWidth: "500px", height: "100px", margin: "10px" }}
              />
            ))
          ) : (
            <p>No image found.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default App;

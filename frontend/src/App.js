import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  /*const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };*/
  const handleImage = (e) => {

  if (!e.target.files || e.target.files.length === 0) {
    return;
  }

  const file = e.target.files[0];

  setImage(file);
  setPreview(URL.createObjectURL(file));
};


  const predict = async () => {

    if (!image) {
      alert("Please upload image first");
      return;
    }

    const data = new FormData();
    data.append("image", image);

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        data
      );

      setResult(res.data.prediction);

    } catch (error) {
      alert("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="container">

      <h1>🌼 Flower Classification AI</h1>
<p style={{marginBottom:"15px", opacity:"0.9"}}>
  Upload a flower image and get instant prediction
</p>


      <input type="file" onChange={handleImage} />

      {preview && <img src={preview} alt="preview" />}

      <br/>

      <button onClick={predict}>
        {loading ? "Predicting..." : "Predict"}
      </button>

      {result && <h2>Result: {result}</h2>}

    </div>
  );
}

export default App;

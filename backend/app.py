from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)
CORS(app)

# Load trained model
model = tf.keras.models.load_model("model/model.h5")

# Your 14 flower classes (from training output)
CLASSES = [
    "astilbe",
    "bellflower",
    "black_eyed_susan",
    "calendula",
    "california_poppy",
    "carnation",
    "common_daisy",
    "coreopsis",
    "dandelion",
    "iris",
    "rose",
    "sunflower",
    "tulip",
    "water_lily"
]


@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"})

    file = request.files["image"]

    # Preprocess
    img = Image.open(file).convert("RGB")
    img = img.resize((224,224))
    img = np.array(img)/255.0
    img = np.expand_dims(img, axis=0)

    # Predict
    pred = model.predict(img)
    result = CLASSES[np.argmax(pred)]

    return jsonify({
        "prediction": result
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)

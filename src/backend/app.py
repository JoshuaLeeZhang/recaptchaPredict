import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import cv2
import numpy as np
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

model = tf.keras.models.load_model('recaptcha_model.keras')

image_type_index_to_string = {
    0: "Bicycle",
    1: "Bridge",
    2: "Bus",
    3: "Car",
    4: "Chimney",
    5: "Crosswalk",
    6: "Hydrant",
    7: "Motorcycle",
    8: "Palm",
    9: "Stair",
    10: "Traffic Light"
}

def preprocess_image(image):
    image = np.array(image)
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    image_resized = cv2.resize(image_rgb, (256, 256))
    expand_dims = np.expand_dims(image_resized/255, 0)
    return expand_dims

ALLOWED_EXTENSIONS = {'png', 'jpg'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/predict', methods=['POST'])
def predict():
    uploaded_file = request.files['image']
    if uploaded_file.filename == '':
        return jsonify({'error': 'No selected file'})
    
    if uploaded_file:
        image = Image.open(uploaded_file.stream)
        processed_image = preprocess_image(image)
        prediction = model.predict(processed_image)
        index_of_image_type = np.argmax(prediction)
        predicted_class = image_type_index_to_string[index_of_image_type]
        return jsonify({'prediction': predicted_class})
    else:
        return jsonify({'error': 'File type not allowed'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5005)

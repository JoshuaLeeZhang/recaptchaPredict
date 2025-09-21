# reCAPTCHA Image Classification

A machine learning project that classifies images into 11 categories commonly found in reCAPTCHA challenges. Includes a CNN model, Flask API, and Next.js frontend.

## Dataset

Uses the [Test Dataset](https://www.kaggle.com/datasets/mikhailma/test-dataset) from Kaggle with 11 categories:

- Bicycle, Bridge, Bus, Car, Chimney, Crosswalk, Hydrant, Motorcycle, Palm, Stair, Traffic Light

**Total**: over 10,000 images

## Quick Start

### Backend
```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd src/backend
python app.py
```

### Frontend
```bash
cd src/frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to use the web interface.

## Usage

1. Upload an image through the web interface
2. Click "Classify Image" 
3. Get prediction for one of 11 categories

## Project Structure

- `main.ipynb` - Model training notebook
- `src/backend/` - Flask API server
- `src/frontend/` - Next.js web app
- `images/` - Dataset organized by category

## Acknowledgments

Dataset: [Test Dataset by mikhailma](https://www.kaggle.com/datasets/mikhailma/test-dataset) on Kaggle
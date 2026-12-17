# ✨ AI Fashion Studio – AI Dress Customizer

An interactive web-based fashion customization application that allows users to explore dress designs, discover outfits using text prompts, personalize design attributes, and save their favorite creations.

## 🌸 Project Overview

AI Fashion Studio makes fashion exploration and dress customization more interactive. Users can browse a curated fashion catalog, search for styles using natural-language-inspired prompts, customize outfit attributes, and maintain a personal collection of saved designs.

The application combines a responsive frontend with a Node.js and Express backend.

## 🚀 Features

- **Fashion Design Catalog:** Explore modern, traditional, party, wedding, and casual outfits.
- **Fashion Assistant:** Enter outfit descriptions to find matching designs from the existing catalog.
- **Color Customization:** Choose from multiple dress colors.
- **Design Customization:** Personalize neckline, sleeves, dress length, embroidery, and border styles.
- **Save Designs:** Store customized selections in browser local storage.
- **Saved Collection:** View previously saved designs.
- **Customization Backend:** Submit design preferences to an Express API that prepares a structured customization prompt.
- **Reset Functionality:** Restore customization settings to their original state.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Interactive functionality |
| Node.js | Backend runtime |
| Express.js | REST API |
| CORS | Cross-origin communication |
| dotenv | Environment configuration |

## 🏗️ Project Structure

```text
AI-Dress-Customizer/
│
├── backend/
│   ├── node_modules/       # Installed locally; not committed
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── index.html
├── style.css
├── script.js
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- A modern web browser
- VS Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/bhavanasapare/AI-Dress-Customizer.git
```

### 2. Navigate to the project

```bash
cd AI-Dress-Customizer
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Start the backend server

```bash
node server.js
```

The backend runs locally at:

```text
http://localhost:5000
```

### 5. Launch the frontend

Open `index.html` in your browser or use the VS Code Live Server extension.

## 🔌 Backend API

The application includes a customization endpoint.

**Endpoint:** `POST /customize`

**Example request:**

```json
{
  "image": "dress-image-data",
  "color": "Maroon",
  "style": "Traditional",
  "sleeves": "Long Sleeves",
  "neckline": "V-Neck",
  "length": "Floor Length",
  "embroidery": "Golden Work",
  "instruction": "Create an elegant festive look"
}
```

The backend validates the image input and returns the customization preferences along with a prepared AI-editing prompt.

**Current Implementation Note:** The backend prepares the prompt but does not yet connect to an AI image-editing model. The Fashion Assistant currently uses keyword-based matching against the existing design catalog.

## 🔮 Future Enhancements

- Integration with an AI-powered image-generation and editing model.
- Real-time virtual dress previews.
- Advanced natural language understanding for fashion prompts.
- Personalized fashion recommendations.
- User authentication and cloud-based design storage.
- More customization options and fashion collections.

## 🎯 Project Objective

To explore how web technologies and AI-oriented fashion workflows can make outfit discovery and personalization more accessible, interactive, and user-friendly.

## 👩‍💻 Developer

**Bhavana Sapare**

B.Tech – Artificial Intelligence and Machine Learning

GitHub: [@bhavanasapare](https://github.com/bhavanasapare)

---

⭐ If you find this project interesting, consider giving the repository a star!




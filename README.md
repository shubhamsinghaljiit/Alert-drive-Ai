# 🚗 Alert Drive AI – Drowsiness Detection System

Alert Drive AI is a real-time **driver drowsiness detection system** built using **Computer Vision and AI**.  
It analyzes eye movements and facial landmarks through a webcam to determine driver alertness and helps improve road safety.

---

## 🌐 Live Demo (Frontend)

👉 **Frontend Demo:**  
🔗 https://alert-drive-ai-nj2c.vercel.app/ 

> ⚠️ **Note:**  
> The live demo shows the complete UI and analytics dashboard.  
> Real-time webcam-based drowsiness detection runs **locally** due to browser and cloud hardware limitations.

---

## 🧠 How It Works

- Uses **MediaPipe Face Mesh** for facial landmark detection  
- Calculates **Eye Aspect Ratio (EAR)** to detect eye closure  
- Tracks:
  - Blink rate
  - Eye closure duration
  - Drowsiness status (Alert / Eyes Closed / Drowsy)
- Displays real-time analytics on the dashboard

---

## 🖥️ Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Tailwind CSS
- Recharts (analytics & graphs)

### Backend
- Python
- Flask
- OpenCV
- MediaPipe
- NumPy

---

## 📂 Project Structure


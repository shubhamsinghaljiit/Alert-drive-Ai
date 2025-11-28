import time
from flask import Flask, jsonify, Response
from flask_cors import CORS
from vision import DrowsinessDetector
import cv2

app = Flask(__name__)
CORS(app)

detector = DrowsinessDetector()


@app.route("/")
def index():
    return jsonify(
        {"message": "Alert Drive AI backend running", "routes": ["/health", "/metrics", "/video_feed"]}
    )


@app.route("/health")
def health():
    return jsonify({"status": "ok"})

@app.route("/analytics")
def analytics():
    data = detector.get_analytics()
    return jsonify(data)


@app.route("/metrics")
def metrics():
    data = detector.get_metrics()
    return jsonify(data)


@app.route("/video_feed")
def video_feed():
    def generate():
        while True:
            frame = detector.get_frame()
            if frame is None:
                time.sleep(0.03)  # avoid tight loop when no frame
                continue

            ret, buffer = cv2.imencode(".jpg", frame)
            if not ret:
                time.sleep(0.03)
                continue

            frame_bytes = buffer.tobytes()
            yield (
                b"--frame\r\n"
                b"Content-Type: image/jpeg\r\n\r\n" + frame_bytes + b"\r\n"
            )

            # 🔹 small delay so we don’t overload CPU / browser
            time.sleep(0.03)  # ~30 fps

    return Response(
        generate(), mimetype="multipart/x-mixed-replace; boundary=frame"
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)

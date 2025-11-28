import cv2
import mediapipe as mp
import time
import math

mp_face_mesh = mp.solutions.face_mesh


def _dist(p1, p2):
    # ✅ correct 2D distance between two landmark points
    return math.dist((p1.x, p1.y), (p2.x, p2.y))


class DrowsinessDetector:
    def __init__(self):
        self.face_mesh = mp_face_mesh.FaceMesh(
            max_num_faces=1,
            refine_landmarks=True,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5,
        )
        self.cap = cv2.VideoCapture(0)

        # Set resolution (helps smoothness)
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

        # thresholds (you can tweak later)
        self.EAR_THRESHOLD = 0.32        # eyes considered closed when EAR < this
        self.CLOSED_EYES_SECONDS = 1.0   # how long to be considered drowsy
        self.BLINK_MAX_DURATION = 1.2    # max duration for blink

        # state variables
        self.blink_count = 0
        self.eye_closed_start = None
        self.eye_closure_duration = 0.0
        self.ear_value = 0.0
        self.status = "No face"
        self.start_time = time.time()

        self.last_frame = None
        self.last_metrics = {
            "ear": 0.0,
            "blinkRate": 0.0,
            "eyeClosureDuration": 0.0,
            "status": "No face",
        }

        # history for analytics
        self.history = []  # list of {"timestamp", "ear", "blinkRate", "eyeClosureDuration", "status"}

    # read a new frame and update last_frame
    def _read_frame(self):
        ok, frame = self.cap.read()
        if not ok:
            return None
        self.last_frame = frame
        return frame

    # for /video_feed to call
    def get_frame(self):
        return self._read_frame()

    # for /metrics: always read a fresh frame
    def get_metrics(self):
        frame = self._read_frame()
        if frame is None:
            return self.last_metrics

        frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = self.face_mesh.process(frame_rgb)

        if not results.multi_face_landmarks:
            self.last_metrics["status"] = "No face"
            return self.last_metrics

        landmarks = results.multi_face_landmarks[0].landmark

        # EAR calculation indices
        left_idx = [33, 160, 158, 133, 153, 144]
        right_idx = [263, 387, 385, 362, 380, 373]

        def ear_for_eye(idx):
            p1, p2, p3, p4, p5, p6 = [landmarks[i] for i in idx]
            return (_dist(p2, p6) + _dist(p3, p5)) / (2.0 * _dist(p1, p4))

        ear = (ear_for_eye(left_idx) + ear_for_eye(right_idx)) / 2.0
        self.ear_value = ear

        now = time.time()

        # Eye logic
        if ear < self.EAR_THRESHOLD:
            if self.eye_closed_start is None:
                self.eye_closed_start = now
            self.eye_closure_duration = now - self.eye_closed_start
        else:
            if self.eye_closed_start is not None:
                closed_time = now - self.eye_closed_start
                if closed_time <= self.BLINK_MAX_DURATION:
                    self.blink_count += 1
            self.eye_closed_start = None
            self.eye_closure_duration = 0.0

        elapsed_minutes = max((now - self.start_time) / 60.0, 1e-6)
        blink_rate_per_min = self.blink_count / elapsed_minutes

        # Status logic
        if self.eye_closure_duration > self.CLOSED_EYES_SECONDS:
            self.status = "Drowsy"
        elif self.eye_closure_duration > 0.2:
            self.status = "Eyes closed"
        else:
            self.status = "Alert"

        metrics = {
            "ear": round(self.ear_value, 3),
            "blinkRate": round(blink_rate_per_min, 1),
            "eyeClosureDuration": round(self.eye_closure_duration, 2),
            "status": self.status,
        }

        self.last_metrics = metrics
        self._record_metrics(metrics)
        return metrics

    # ---------- Analytics helpers ----------

    def _record_metrics(self, metrics: dict):
        entry = {
            "timestamp": time.time(),
            "ear": metrics["ear"],
            "blinkRate": metrics["blinkRate"],
            "eyeClosureDuration": metrics["eyeClosureDuration"],
            "status": metrics["status"],
        }
        self.history.append(entry)
        # keep only last 600 points
        if len(self.history) > 600:
            self.history = self.history[-600:]

    def get_analytics(self):
        if not self.history:
            return {
                "summary": {
                    "totalSamples": 0,
                    "avgEar": 0.0,
                    "avgBlinkRate": 0.0,
                    "avgClosure": 0.0,
                    "drowsyEvents": 0,
                    "eyesClosedEvents": 0,
                },
                "history": [],
            }

        total = len(self.history)
        avg_ear = sum(h["ear"] for h in self.history) / total
        avg_blink = sum(h["blinkRate"] for h in self.history) / total
        avg_closure = sum(h["eyeClosureDuration"] for h in self.history) / total

        drowsy_events = sum(1 for h in self.history if h["status"] == "Drowsy")
        eyes_closed_events = sum(1 for h in self.history if h["status"] == "Eyes closed")

        formatted_history = []
        for h in self.history:
            formatted_history.append(
                {
                    "time": time.strftime("%H:%M:%S", time.localtime(h["timestamp"])),
                    "ear": h["ear"],
                    "status": h["status"],
                }
            )

        return {
            "summary": {
                "totalSamples": total,
                "avgEar": round(avg_ear, 3),
                "avgBlinkRate": round(avg_blink, 1),
                "avgClosure": round(avg_closure, 2),
                "drowsyEvents": drowsy_events,
                "eyesClosedEvents": eyes_closed_events,
            },
            "history": formatted_history,
        }

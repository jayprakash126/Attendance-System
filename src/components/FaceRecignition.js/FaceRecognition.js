import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import { faceRecognitionAPI, sendParentNotification } from "../../api/dummyApi";

const FaceRecognition = ({ onPresent }) => {
  const webcamRef = useRef(null);
  const [msg, setMsg] = useState("");

  const captureAndRecognize = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    const result = await faceRecognitionAPI(imageSrc);
    if (result.recognized) {
      setMsg("Face recognized! Marked as present.");
      await sendParentNotification(result.studentId, 'entry');
      if (onPresent) onPresent();
    } else {
      setMsg("Face not recognized. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <Webcam ref={webcamRef} screenshotFormat="image/jpeg" className="rounded-xl border-2 border-blue-400" />
      <button onClick={captureAndRecognize} className="bg-blue-600 text-white rounded px-4 py-2 mt-5">Scan Face</button>
      {msg && <div className="mt-3">{msg}</div>}
    </div>
  );
};
export default FaceRecognition;

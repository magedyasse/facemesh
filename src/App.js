
// Install dependencies Done 
// Import dependencies  Done
// Setup webcam and canvas Done 
// Define references to those Done 
// Load facemesh Done 
// Detect function Done 
// Drawing utilities
// Load triangulation
// Setup triangle path
// Setup point drawing
// Add drawMesh to detect function

import React , { useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as facemesh from '@tensorflow-models/facemesh';
import Webcam from 'react-webcam';
import logo from './logo.svg';
import { drawMesh } from './utilities';
import './App.css';

function App() {

  // Setup webcam and canvas
  const webcamRef = useRef(null);

  const canvasRef = useRef(null);


  // Load facemesh
  const runFacemesh = async () => {
    const net = await facemesh.load({
      inputResolution: { width: 640, height: 480 },scale: 0.8,
    });
    setInterval(() => {
      detect(net);
    }, 100);  
    };


  // Detect function
  const detect = async (net) => {
    if (
      typeof webcamRef.current !== "undefined" &&
      webcamRef.current !== null &&
      webcamRef.current.video.readyState === 4
    ) {
      // Get Video Properties
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;

      // set video width
      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;


      // set canvas width
      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      // make detections
      const face = await net.estimateFaces(video);
      console.log(face);

      // get canvas context for drawing
      const ctx = canvasRef.current.getContext("2d");
      drawMesh(face, ctx);
    } 
  } ;  

  runFacemesh();
  return (
    <div className="App">
      <header className="App-header">
       
     
      <Webcam ref={webcamRef} style={
        {
           position: "absolute", 
           marginLeft: "auto", 
           marginRight: "auto", 
           left: 0, 
           right: 0, 
           textAlign: "center", 
           zindex: 9, 
           width: 640, 
           height: 480 
       }
      } />

      <canvas ref={canvasRef} style={
        {
           position: "absolute",
            marginLeft: "auto",
            marginRight: "auto",
            left: 0,
            right: 0,
            textAlign: "center",
            zindex: 9,
            width: 640,
            height: 480
        }
      } />

      </header>

      </div>
  );
}

export default App;

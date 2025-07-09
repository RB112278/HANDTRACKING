import { useEffect, useRef, useState } from 'react';
import { Hands, Results } from '@mediapipe/hands';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { HAND_CONNECTIONS } from '@mediapipe/hands';

const HandTracker = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream;
    let isInitializing = false;

    const initializeCamera = async () => {
      if (isInitializing) {
        console.log('Already initializing, skipping...');
        return;
      }
      
      isInitializing = true;
      
      try {
        console.log('Starting camera initialization...');
        
        // Wait for video element first
        while (!videoRef.current) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        console.log('Video element found, requesting camera access...');
        
        // Get camera access
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            width: 640, 
            height: 480,
            facingMode: 'user'
          } 
        });
        
        console.log('Camera access granted, setting up video...');
        
        const video = videoRef.current;
        video.srcObject = stream;
        
        // Wait for video to load and play
        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error('Video metadata loading timed out'));
          }, 10000);
          
          video.onloadedmetadata = () => {
            console.log('Video metadata loaded, starting playback...');
            clearTimeout(timeout);
            video.play().then(() => {
              console.log('Video playing successfully');
              resolve();
            }).catch(reject);
          };
        });

        console.log('Video playing, initializing hand tracking...');
        
        // Initialize MediaPipe Hands
        const hands = new Hands({
          locateFile: (file) => {
            console.log('Loading MediaPipe file:', file);
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
          }
        });

        console.log('MediaPipe Hands instance created');

        hands.setOptions({
          maxNumHands: 2,
          modelComplexity: 0,
          minDetectionConfidence: 0.3,
          minTrackingConfidence: 0.3
        });

        console.log('MediaPipe options set');

        // Remove the continuous test drawing since it's interfering
        
        let isInitialized = false;
        let frameCount = 0;
        
        hands.onResults((results: Results) => {
          frameCount++;
          if (frameCount % 60 === 0) { // Log every 60 frames to reduce spam
            console.log(`Frame ${frameCount} processed, hands detected:`, results.multiHandLandmarks?.length || 0);
          }
          
          if (!isInitialized) {
            console.log('Hand tracking initialized successfully');
            isInitialized = true;
            setIsLoading(false);
            setError(null); // Clear any previous errors since tracking is working
          }

          const canvas = canvasRef.current;
          const video = videoRef.current;
          
          if (!canvas || !video) return;

          const canvasCtx = canvas.getContext('2d');
          if (!canvasCtx) return;

          // Always clear the entire canvas first
          canvasCtx.save();
          canvasCtx.clearRect(0, 0, canvas.width, canvas.height);

          // Draw hand landmarks and connections
          if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            console.log('Drawing', results.multiHandLandmarks.length, 'hands');
            
            for (const landmarks of results.multiHandLandmarks) {
              // Draw hand connections (skeleton)
              drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
                color: '#00FF00',
                lineWidth: 3
              });
              
              // Draw hand landmarks (dots)
              drawLandmarks(canvasCtx, landmarks, {
                color: '#FF0000',
                lineWidth: 2,
                radius: 5
              });
            }
          }
          
          canvasCtx.restore();
        });

        console.log('MediaPipe results handler set up');

        // Add timeout for MediaPipe initialization
        const mediaTimeout = setTimeout(() => {
          if (!isInitialized) {
            console.error('MediaPipe initialization timed out after 30 seconds');
            setError('Hand tracking initialization timed out');
            setIsLoading(false);
          }
        }, 30000);

        // Process frames
        const processFrame = async () => {
          if (videoRef.current && !videoRef.current.paused) {
            try {
              await hands.send({ image: videoRef.current });
            } catch (err) {
              console.error('Error processing frame:', err);
            }
          }
          requestAnimationFrame(processFrame);
        };

        processFrame();
        console.log('Hand tracking processing started');
      } catch (err) {
        console.error('Camera initialization failed:', err);
        setError(`Failed to initialize camera: ${err}`);
        setIsLoading(false);
      }
    };

    // Add a delay to ensure component is fully rendered
    setTimeout(() => {
      initializeCamera();
    }, 500);

    // Cleanup function
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Video with hand tracking overlay */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        playsInline
        muted
        style={{ transform: 'scaleX(-1)' }}
      />
      
      {/* Canvas overlay for hand tracking */}
      <canvas
        ref={canvasRef}
        width="640"
        height="480"
        className="absolute pointer-events-none"
        style={{ 
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '100%',
          height: '100%',
          transform: 'scaleX(-1)',
          zIndex: 10
        }}
      />
      
      {/* Show loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Loading...</h2>
            <p>Initializing hand tracking...</p>
          </div>
        </div>
      )}
      
      {/* Show error overlay only if there's an actual error */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Error</h2>
            <p>{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HandTracker;
// Gesture Recognition System
class GestureRecognizer {
    constructor() {
        this.hands = null;
        this.camera = null;
        this.videoElement = null;
        this.onResultsCallback = null;

        // Gesture history for temporal analysis
        this.gestureHistory = [];
        this.maxHistoryLength = 10;

        // Previous hand positions for motion detection
        this.previousHandPositions = new Map();
    }

    async initialize(videoElement, onResults) {
        this.videoElement = videoElement;
        this.onResultsCallback = onResults;

        console.log('🔧 Configuring MediaPipe Hands...');

        // Check if MediaPipe Hands is available
        if (typeof Hands === 'undefined') {
            throw new Error('MediaPipe Hands library not loaded. Check your internet connection.');
        }

        // Initialize MediaPipe Hands
        this.hands = new Hands({
            locateFile: (file) => {
                const url = `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
                console.log(`📥 Loading: ${file}`);
                return url;
            }
        });

        this.hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,  // More lenient
            minTrackingConfidence: 0.5    // More lenient
        });

        console.log('✓ MediaPipe configured');

        this.hands.onResults((results) => this.processResults(results));

        // Wait for video to be ready
        if (videoElement.readyState < 2) {
            console.log('⏳ Waiting for video to be ready...');
            await new Promise((resolve) => {
                videoElement.onloadedmetadata = resolve;
            });
        }

        console.log('✓ Video ready');
        console.log('🎥 Starting camera feed...');

        // Initialize camera
        this.camera = new Camera(videoElement, {
            onFrame: async () => {
                await this.hands.send({ image: videoElement });
            },
            width: 1280,
            height: 720
        });

        await this.camera.start();
        console.log('✓ Camera started');
    }

    processResults(results) {
        if (!results.multiHandLandmarks) {
            if (this.onResultsCallback) {
                this.onResultsCallback([]);
            }
            return;
        }

        const recognizedHands = [];

        for (let i = 0; i < results.multiHandLandmarks.length; i++) {
            const landmarks = results.multiHandLandmarks[i];
            const handedness = results.multiHandedness[i].label; // "Left" or "Right"

            const handData = {
                landmarks: landmarks,
                handedness: handedness,
                puppetType: this.classifyPuppetType(landmarks),
                gesture: this.detectGesture(landmarks, handedness),
                position: this.getHandCenter(landmarks),
                velocity: this.calculateVelocity(landmarks, handedness)
            };

            recognizedHands.push(handData);
        }

        if (this.onResultsCallback) {
            this.onResultsCallback(recognizedHands);
        }
    }

    // Classify hand shape into puppet types
    classifyPuppetType(landmarks) {
        const fingerStates = this.getFingerStates(landmarks);

        // Count extended fingers
        const extendedCount = Object.values(fingerStates).filter(v => v).length;

        // Bird: Thumb and index finger extended (beak shape)
        // More lenient - just need thumb and index, others can be flexible
        if (fingerStates.thumb && fingerStates.index && extendedCount <= 3) {
            return 'bird';
        }

        // Rabbit: Index and middle finger extended (ear shape)
        // Peace sign / V-shape
        if (fingerStates.index && fingerStates.middle && !fingerStates.ring && !fingerStates.pinky) {
            const separation = this.getFingerSeparation(landmarks, 8, 12);
            if (separation > 0.08) { // More lenient separation
                return 'rabbit';
            }
        }

        // Dog: Three or more fingers extended
        if (extendedCount >= 3 && fingerStates.index) {
            return 'dog';
        }

        // If all fingers extended, show as ready/open hand
        if (extendedCount >= 4) {
            return 'dog'; // Default to dog for open hand
        }

        // Default
        return 'none';
    }

    // Detect specific gestures for abilities
    detectGesture(landmarks, handedness) {
        const fingerStates = this.getFingerStates(landmarks);

        // Beak-like pinch (bird attack) - more lenient
        if (this.isPinching(landmarks)) {
            return {
                type: 'pinch',
                ability: 'wing-flare',
                strength: this.getPinchStrength(landmarks)
            };
        }

        // Two-finger pose (dog bark pulse) - peace sign
        if (fingerStates.index && fingerStates.middle &&
            !fingerStates.ring && !fingerStates.pinky) {
            return {
                type: 'two-finger',
                ability: 'bark-pulse',
                strength: 0.8
            };
        }

        // Hop gesture (rabbit ground ripple) - detect upward motion OR just fist
        const velocity = this.calculateVelocity(landmarks, handedness);
        if (velocity.y < -0.01 || this.isHandClosed(landmarks)) { // More lenient - detect any fist
            return {
                type: 'hop',
                ability: 'ground-ripple',
                strength: Math.min(Math.abs(velocity.y) * 50 + 0.5, 1.0)
            };
        }

        return {
            type: 'none',
            ability: null,
            strength: 0
        };
    }

    // Helper: Get finger extension states
    getFingerStates(landmarks) {
        return {
            thumb: this.isFingerExtended(landmarks, 'thumb'),
            index: this.isFingerExtended(landmarks, 'index'),
            middle: this.isFingerExtended(landmarks, 'middle'),
            ring: this.isFingerExtended(landmarks, 'ring'),
            pinky: this.isFingerExtended(landmarks, 'pinky')
        };
    }

    // Helper: Check if finger is extended
    isFingerExtended(landmarks, fingerName) {
        const fingerTips = {
            thumb: 4,
            index: 8,
            middle: 12,
            ring: 16,
            pinky: 20
        };

        const fingerPips = {
            thumb: 3,
            index: 6,
            middle: 10,
            ring: 14,
            pinky: 18
        };

        const tipIndex = fingerTips[fingerName];
        const pipIndex = fingerPips[fingerName];
        const wrist = landmarks[0];

        const tipDistance = this.distance3D(landmarks[tipIndex], wrist);
        const pipDistance = this.distance3D(landmarks[pipIndex], wrist);

        // For thumb, check x-axis extension
        if (fingerName === 'thumb') {
            return Math.abs(landmarks[tipIndex].x - landmarks[pipIndex].x) > 0.05;
        }

        return tipDistance > pipDistance * 1.1;
    }

    // Helper: Detect pinching gesture
    isPinching(landmarks) {
        const thumbTip = landmarks[4];
        const indexTip = landmarks[8];
        const distance = this.distance3D(thumbTip, indexTip);
        return distance < 0.08; // More lenient proximity
    }

    // Helper: Get pinch strength
    getPinchStrength(landmarks) {
        const thumbTip = landmarks[4];
        const indexTip = landmarks[8];
        const distance = this.distance3D(thumbTip, indexTip);
        return Math.max(0, 1 - (distance / 0.08));
    }

    // Helper: Check if hand is closed (fist)
    isHandClosed(landmarks) {
        const fingerStates = this.getFingerStates(landmarks);
        const closedFingers = Object.values(fingerStates).filter(state => !state).length;
        return closedFingers >= 4;
    }

    // Helper: Get separation between two finger tips
    getFingerSeparation(landmarks, finger1Index, finger2Index) {
        return this.distance3D(landmarks[finger1Index], landmarks[finger2Index]);
    }

    // Helper: Calculate hand center position
    getHandCenter(landmarks) {
        const wrist = landmarks[0];
        const middleMcp = landmarks[9];
        return {
            x: (wrist.x + middleMcp.x) / 2,
            y: (wrist.y + middleMcp.y) / 2,
            z: (wrist.z + middleMcp.z) / 2
        };
    }

    // Helper: Calculate hand velocity
    calculateVelocity(landmarks, handedness) {
        const currentPos = this.getHandCenter(landmarks);
        const key = handedness;

        if (!this.previousHandPositions.has(key)) {
            this.previousHandPositions.set(key, currentPos);
            return { x: 0, y: 0, z: 0 };
        }

        const prevPos = this.previousHandPositions.get(key);
        const velocity = {
            x: currentPos.x - prevPos.x,
            y: currentPos.y - prevPos.y,
            z: currentPos.z - prevPos.z
        };

        this.previousHandPositions.set(key, currentPos);
        return velocity;
    }

    // Helper: Analyze overall hand shape
    analyzeHandShape(landmarks) {
        const palmSize = this.distance3D(landmarks[0], landmarks[9]);
        const fingerSpread = this.distance3D(landmarks[4], landmarks[20]);

        return {
            palmSize: palmSize,
            fingerSpread: fingerSpread,
            aspectRatio: fingerSpread / palmSize
        };
    }

    // Helper: 3D distance calculation
    distance3D(point1, point2) {
        const dx = point1.x - point2.x;
        const dy = point1.y - point2.y;
        const dz = point1.z - point2.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }

    // Helper: 2D distance calculation
    distance2D(point1, point2) {
        const dx = point1.x - point2.x;
        const dy = point1.y - point2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

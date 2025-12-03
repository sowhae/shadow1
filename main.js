// Main Application Entry Point
class PuppetBattleApp {
    constructor() {
        this.gestureRecognizer = null;
        this.battleSystem = null;
        this.initialized = false;
    }

    async initialize() {
        console.log('🚀 Initializing Puppet Battle System...');

        try {
            // Get DOM elements
            const videoElement = document.getElementById('webcam');
            const battleCanvas = document.getElementById('battleCanvas');
            const overlayCanvas = document.getElementById('handOverlay');

            console.log('✓ DOM elements found');

            // Show loading status
            this.updateStatus('Requesting camera access...');

            // Request camera access first
            console.log('📷 Requesting camera access...');
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 1280,
                    height: 720
                }
            });
            videoElement.srcObject = stream;
            console.log('✓ Camera access granted');

            this.updateStatus('Loading MediaPipe Hands...');

            // Initialize battle system
            this.battleSystem = new BattleSystem(battleCanvas, overlayCanvas);
            console.log('✓ Battle system created');

            // Initialize gesture recognizer
            this.gestureRecognizer = new GestureRecognizer();
            console.log('📡 Initializing MediaPipe...');

            await this.gestureRecognizer.initialize(
                videoElement,
                (recognizedHands) => this.onHandsDetected(recognizedHands)
            );
            console.log('✓ MediaPipe initialized');

            this.updateStatus('Ready! Show your hands!');

            // Start battle system
            this.battleSystem.start();

            this.initialized = true;
            console.log('✅ Puppet Battle System initialized successfully!');

            // Show instructions
            this.showInstructions();

            // Hide status after 2 seconds
            setTimeout(() => {
                const status = document.getElementById('status');
                if (status) status.style.opacity = '0';
            }, 2000);

        } catch (error) {
            console.error('❌ Failed to initialize:', error);
            this.showError(error.message || 'Unknown error occurred');
        }
    }

    updateStatus(message) {
        let status = document.getElementById('status');
        if (!status) {
            status = document.createElement('div');
            status.id = 'status';
            status.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0, 0, 0, 0.9);
                color: #00ffff;
                padding: 30px 60px;
                border-radius: 10px;
                font-size: 24px;
                font-family: monospace;
                text-align: center;
                z-index: 1000;
                border: 2px solid #00ffff;
                box-shadow: 0 0 30px rgba(0, 255, 255, 0.5);
                transition: opacity 0.5s;
            `;
            document.body.appendChild(status);
        }
        status.textContent = message;
        status.style.opacity = '1';
        console.log('📝 Status:', message);
    }

    onHandsDetected(recognizedHands) {
        if (!this.battleSystem) return;

        // Debug logging every 60 frames (~1 second)
        if (!this.frameCount) this.frameCount = 0;
        this.frameCount++;
        if (this.frameCount % 60 === 0) {
            console.log(`👋 Detected ${recognizedHands.length} hand(s)`);
            recognizedHands.forEach((hand, i) => {
                console.log(`  Hand ${i + 1}: ${hand.puppetType}, Gesture: ${hand.gesture.type}`);
            });
        }

        // Update players with detected hands
        this.battleSystem.updatePlayers(recognizedHands);

        // Update overlay visualization
        this.battleSystem.drawHandOverlay(recognizedHands);
    }

    showInstructions() {
        const instructions = `
╔═══════════════════════════════════════════════════════════════╗
║         HAND GESTURE PUPPET BATTLE - INSTRUCTIONS             ║
╚═══════════════════════════════════════════════════════════════╝

🎮 PUPPET TYPES:
  🐦 BIRD    - Thumb + Index finger (like a beak)
  🐕 DOG     - Index + Middle + Ring fingers
  🐰 RABBIT  - Index + Middle fingers in V-shape (ears)

⚡ ABILITIES:
  🐦 Wing Flare    - Pinch thumb and index together
  🐕 Bark Pulse    - Show two fingers (index + middle)
  🐰 Ground Ripple - Make a fist and move hand upward (hop)

💥 BATTLE MECHANICS:
  • Two players can battle simultaneously
  • Each ability has a 2-second cooldown
  • When effects overlap, they create color-mix explosions!
  • Player 1 (Cyan) vs Player 2 (Magenta)

📊 HUD ELEMENTS:
  • Top-right: Hand detection overlay
  • Top-left: Player 1 status (Cyan)
  • Bottom-left: Player 2 status (Magenta)
  • Cooldown bars show ability availability

👋 TIPS:
  • Make clear, distinct hand shapes
  • Hold gestures steady for best detection
  • Try overlapping your effects for epic explosions!

Ready to battle! Show your hands to the camera! 🚀
        `;

        console.log(instructions);
    }

    showError(message) {
        console.error(`
╔═══════════════════════════════════════════════════════════════╗
║                          ERROR                                ║
╚═══════════════════════════════════════════════════════════════╝

${message}

Common issues:
• Camera permission denied - Please allow camera access
• MediaPipe failed to load - Check your internet connection
• Browser compatibility - Use latest Chrome, Firefox, or Edge

Please refresh the page and try again.
        `);

        // Show error on page
        document.body.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center;
                        height: 100vh; color: #ff4444; font-family: monospace;
                        text-align: center; padding: 20px;">
                <div>
                    <h1>⚠️ Initialization Error</h1>
                    <p style="margin: 20px 0;">${message}</p>
                    <button onclick="location.reload()"
                            style="padding: 10px 20px; font-size: 16px;
                                   cursor: pointer; background: #00ffff;
                                   border: none; border-radius: 5px;">
                        Retry
                    </button>
                </div>
            </div>
        `;
    }
}

// Initialize app when page loads
window.addEventListener('load', async () => {
    const app = new PuppetBattleApp();
    await app.initialize();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden - pausing...');
    } else {
        console.log('Page visible - resuming...');
    }
});

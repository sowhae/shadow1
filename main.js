// Main Application Entry Point
class PuppetBattleApp {
    constructor() {
        this.gestureRecognizer = null;
        this.battleSystem = null;
        this.initialized = false;
    }

    async initialize() {
        console.log('Initializing Puppet Battle System...');

        try {
            // Get DOM elements
            const videoElement = document.getElementById('webcam');
            const battleCanvas = document.getElementById('battleCanvas');
            const overlayCanvas = document.getElementById('handOverlay');

            // Initialize battle system
            this.battleSystem = new BattleSystem(battleCanvas, overlayCanvas);

            // Initialize gesture recognizer
            this.gestureRecognizer = new GestureRecognizer();
            await this.gestureRecognizer.initialize(
                videoElement,
                (recognizedHands) => this.onHandsDetected(recognizedHands)
            );

            // Start battle system
            this.battleSystem.start();

            this.initialized = true;
            console.log('Puppet Battle System initialized successfully!');

            // Show instructions
            this.showInstructions();

        } catch (error) {
            console.error('Failed to initialize:', error);
            this.showError(error.message);
        }
    }

    onHandsDetected(recognizedHands) {
        if (!this.battleSystem) return;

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

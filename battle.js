// Battle System
class Player {
    constructor(id, color) {
        this.id = id;
        this.color = color;
        this.puppetType = 'none';
        this.handData = null;
        this.cooldowns = {
            primary: 0
        };
        this.maxCooldown = 2000; // 2 seconds in milliseconds
        this.lastAbilityTime = 0;

        // Animation states
        this.animationState = {
            flapping: false,
            barking: false,
            hopping: false
        };
        this.animationEndTime = 0;
    }

    update(handData, deltaTime) {
        this.handData = handData;
        if (handData) {
            this.puppetType = handData.puppetType;
        }

        // Update cooldowns
        if (this.cooldowns.primary > 0) {
            this.cooldowns.primary = Math.max(0, this.cooldowns.primary - deltaTime * 1000);
        }

        // Update animation states
        const now = Date.now();
        if (now > this.animationEndTime) {
            this.animationState.flapping = false;
            this.animationState.barking = false;
            this.animationState.hopping = false;
        }
    }

    triggerAnimation(type, duration = 500) {
        this.animationState[type] = true;
        this.animationEndTime = Date.now() + duration;
    }

    canUseAbility() {
        return this.cooldowns.primary === 0;
    }

    useAbility() {
        if (this.canUseAbility()) {
            this.cooldowns.primary = this.maxCooldown;
            return true;
        }
        return false;
    }

    getCooldownProgress() {
        return 1 - (this.cooldowns.primary / this.maxCooldown);
    }
}

class BattleSystem {
    constructor(canvas, overlayCanvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.overlayCanvas = overlayCanvas;
        this.overlayCtx = overlayCanvas.getContext('2d');

        // Set canvas sizes
        this.resizeCanvases();
        window.addEventListener('resize', () => this.resizeCanvases());

        this.particleSystem = new ParticleSystem();
        this.animalRenderer = new AnimalRenderer(canvas, this.ctx);
        this.players = [
            new Player(0, '#00ffff'), // Cyan
            new Player(1, '#ff00ff')  // Magenta
        ];

        this.lastFrameTime = Date.now();
        this.running = false;

        // Ability names by puppet type
        this.abilityNames = {
            bird: 'Wing Flare',
            dog: 'Bark Pulse',
            rabbit: 'Ground Ripple',
            none: 'None'
        };

        // Performance optimization
        this.frameSkip = 0;
    }

    resizeCanvases() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    start() {
        this.running = true;
        this.gameLoop();
    }

    stop() {
        this.running = false;
    }

    updatePlayers(recognizedHands) {
        const deltaTime = (Date.now() - this.lastFrameTime) / 1000;
        this.lastFrameTime = Date.now();

        // Map recognized hands to players
        for (let i = 0; i < this.players.length; i++) {
            if (i < recognizedHands.length) {
                this.players[i].update(recognizedHands[i], deltaTime);

                // Check for ability activation
                const handData = recognizedHands[i];
                if (handData.gesture.type !== 'none' && this.players[i].canUseAbility()) {
                    this.activateAbility(this.players[i], handData);
                }
            } else {
                this.players[i].update(null, deltaTime);
            }
        }

        // Update UI
        this.updateUI();
    }

    activateAbility(player, handData) {
        if (!player.useAbility()) return;

        const x = handData.position.x * this.canvas.width;
        const y = handData.position.y * this.canvas.height;
        const strength = handData.gesture.strength;

        switch (handData.gesture.ability) {
            case 'wing-flare':
                this.particleSystem.createWingFlare(x, y, player.color, strength);
                player.triggerAnimation('flapping', 600);
                break;
            case 'bark-pulse':
                this.particleSystem.createBarkPulse(x, y, player.color, strength);
                player.triggerAnimation('barking', 800);
                break;
            case 'ground-ripple':
                this.particleSystem.createGroundRipple(x, y, player.color, strength);
                player.triggerAnimation('hopping', 700);
                break;
        }
    }

    updateUI() {
        this.players.forEach((player, index) => {
            const panel = document.querySelector(`.player-${index + 1}`);
            if (!panel) return;

            // Update puppet type display
            const puppetTypeEl = panel.querySelector('.puppet-type');
            const puppetName = player.puppetType === 'none' ? 'Detecting...' :
                              player.puppetType.charAt(0).toUpperCase() + player.puppetType.slice(1);
            puppetTypeEl.textContent = puppetName;

            // Update ability name
            const abilityNameEl = panel.querySelector('.ability-name');
            abilityNameEl.textContent = this.abilityNames[player.puppetType] || 'None';

            // Update cooldown bar
            const cooldownBar = panel.querySelector('.cooldown-bar');
            const progress = player.getCooldownProgress();
            cooldownBar.style.setProperty('--progress', `${progress * 100}%`);

            if (progress < 1) {
                cooldownBar.classList.add('cooling');
            } else {
                cooldownBar.classList.remove('cooling');
            }
        });
    }

    gameLoop() {
        if (!this.running) return;

        const now = Date.now();
        const deltaTime = (now - this.lastFrameTime) / 1000;

        // Clear main canvas with gradient background
        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid only occasionally to reduce lag
        if (this.frameSkip % 30 === 0) {
            this.drawBackground();
        }
        this.frameSkip++;

        // Update and draw particle system
        this.particleSystem.update(deltaTime);
        this.particleSystem.draw(this.ctx);

        // Check for collisions and create explosions
        const collisions = this.particleSystem.checkCollisions();
        collisions.forEach(collision => {
            this.particleSystem.createExplosion(
                collision.x,
                collision.y,
                collision.color1,
                collision.color2
            );
        });

        // Draw animals
        this.drawHandSilhouettes();

        requestAnimationFrame(() => this.gameLoop());
    }

    drawBackground() {
        this.ctx.save();
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        this.ctx.lineWidth = 1;

        const gridSize = 50;
        for (let x = 0; x < this.canvas.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }

        for (let y = 0; y < this.canvas.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }

        this.ctx.restore();
    }

    drawHandSilhouettes() {
        this.players.forEach(player => {
            if (!player.handData) return;

            const handData = player.handData;
            const x = handData.position.x * this.canvas.width;
            const y = handData.position.y * this.canvas.height;

            // Draw the animal puppet
            this.animalRenderer.renderAnimal(
                player.puppetType,
                x,
                y,
                player.color,
                player.animationState
            );
        });
    }

    drawHandOverlay(recognizedHands) {
        const w = this.overlayCanvas.width;
        const h = this.overlayCanvas.height;

        // Clear overlay
        this.overlayCtx.clearRect(0, 0, w, h);

        // Draw detected hands
        recognizedHands.forEach((handData, index) => {
            const landmarks = handData.landmarks;
            const color = this.players[index].color;

            this.overlayCtx.save();
            this.overlayCtx.strokeStyle = color;
            this.overlayCtx.lineWidth = 2;
            this.overlayCtx.shadowBlur = 10;
            this.overlayCtx.shadowColor = color;

            // Draw connections
            const connections = this.getHandConnections();
            connections.forEach(([start, end]) => {
                const startPoint = landmarks[start];
                const endPoint = landmarks[end];

                this.overlayCtx.beginPath();
                this.overlayCtx.moveTo(startPoint.x * w, startPoint.y * h);
                this.overlayCtx.lineTo(endPoint.x * w, endPoint.y * h);
                this.overlayCtx.stroke();
            });

            // Draw landmarks
            this.overlayCtx.fillStyle = color;
            landmarks.forEach(landmark => {
                this.overlayCtx.beginPath();
                this.overlayCtx.arc(landmark.x * w, landmark.y * h, 3, 0, Math.PI * 2);
                this.overlayCtx.fill();
            });

            this.overlayCtx.restore();
        });
    }

    getHandConnections() {
        return [
            // Thumb
            [0, 1], [1, 2], [2, 3], [3, 4],
            // Index finger
            [0, 5], [5, 6], [6, 7], [7, 8],
            // Middle finger
            [0, 9], [9, 10], [10, 11], [11, 12],
            // Ring finger
            [0, 13], [13, 14], [14, 15], [15, 16],
            // Pinky
            [0, 17], [17, 18], [18, 19], [19, 20],
            // Palm
            [5, 9], [9, 13], [13, 17]
        ];
    }
}

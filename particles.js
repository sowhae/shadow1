// Particle System for Visual Effects
class Particle {
    constructor(x, y, config) {
        this.x = x;
        this.y = y;
        this.vx = config.vx || 0;
        this.vy = config.vy || 0;
        this.life = config.life || 1.0;
        this.maxLife = config.life || 1.0;
        this.size = config.size || 5;
        this.color = config.color || '#ffffff';
        this.alpha = config.alpha || 1.0;
        this.decay = config.decay || 0.02;
        this.gravity = config.gravity || 0;
        this.glow = config.glow || 0;
        this.type = config.type || 'circle';
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime * 60;
        this.y += this.vy * deltaTime * 60;
        this.vy += this.gravity * deltaTime * 60;
        this.life -= this.decay * deltaTime * 60;
        this.alpha = this.life / this.maxLife;
        return this.life > 0;
    }

    draw(ctx) {
        if (this.life <= 0) return;

        ctx.save();
        ctx.globalAlpha = this.alpha;

        // Add glow effect
        if (this.glow > 0) {
            ctx.shadowBlur = this.glow;
            ctx.shadowColor = this.color;
        }

        ctx.fillStyle = this.color;

        switch (this.type) {
            case 'circle':
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'star':
                this.drawStar(ctx, this.x, this.y, 5, this.size, this.size / 2);
                break;
            case 'ring':
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 2;
                ctx.stroke();
                break;
        }

        ctx.restore();
    }

    drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);

        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }

        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.effects = [];
        this.maxParticles = 150; // Drastically reduced for performance
    }

    // Wing-flare attack (bird ability)
    createWingFlare(x, y, color, strength) {
        if (this.particles.length >= this.maxParticles) return;

        const particleCount = Math.floor(8 * strength); // Reduced from 20
        const angleOffset = Math.random() * Math.PI * 2;

        for (let i = 0; i < particleCount; i++) {
            if (this.particles.length >= this.maxParticles) break;

            const angle = (i / particleCount) * Math.PI * 2 + angleOffset;
            const speed = 3 + Math.random() * 4;

            this.particles.push(new Particle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 0.8, // Shorter life
                size: 4 + Math.random() * 2,
                color: color,
                decay: 0.025, // Faster decay
                glow: 5, // Reduced glow
                type: 'circle' // Simpler shape
            }));
        }

        // Create expanding ring effect
        this.effects.push({
            type: 'expanding-ring',
            x: x,
            y: y,
            radius: 0,
            maxRadius: 150,
            color: color,
            life: 1.0,
            playerId: color
        });
    }

    // Bark pulse (dog ability)
    createBarkPulse(x, y, color, strength) {
        if (this.particles.length >= this.maxParticles) return;

        const ringCount = 2; // Reduced from 3

        for (let i = 0; i < ringCount; i++) {
            setTimeout(() => {
                this.effects.push({
                    type: 'shockwave',
                    x: x,
                    y: y,
                    radius: 0,
                    maxRadius: 200,
                    color: color,
                    life: 0.8, // Shorter
                    speed: 6, // Faster
                    playerId: color
                });

                // Add sound wave particles - drastically reduced
                const particleCount = 6; // Reduced from 20
                for (let j = 0; j < particleCount; j++) {
                    if (this.particles.length >= this.maxParticles) break;

                    const angle = (j / particleCount) * Math.PI * 2;
                    const speed = 2 + Math.random() * 2;

                    this.particles.push(new Particle(x, y, {
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed,
                        life: 0.6,
                        size: 5,
                        color: color,
                        decay: 0.03,
                        glow: 3,
                        type: 'circle'
                    }));
                }
            }, i * 200);
        }
    }

    // Ground ripple (rabbit ability)
    createGroundRipple(x, y, color, strength) {
        if (this.particles.length >= this.maxParticles) return;

        const baseY = y + 100; // Ground level

        // Create ripple waves - reduced
        for (let i = 0; i < 3; i++) { // Reduced from 5
            setTimeout(() => {
                this.effects.push({
                    type: 'ground-wave',
                    x: x,
                    y: baseY,
                    width: 0,
                    maxWidth: 300,
                    color: color,
                    life: 0.7, // Shorter
                    playerId: color
                });

                // Dust particles - drastically reduced
                for (let j = 0; j < 4; j++) { // Reduced from 10
                    if (this.particles.length >= this.maxParticles) break;

                    const offsetX = (Math.random() - 0.5) * 200;
                    this.particles.push(new Particle(x + offsetX, baseY, {
                        vx: (Math.random() - 0.5) * 2,
                        vy: -2 - Math.random() * 3,
                        life: 0.6,
                        size: 4,
                        color: color,
                        decay: 0.025,
                        gravity: 0.1,
                        glow: 3,
                        type: 'circle'
                    }));
                }
            }, i * 100);
        }
    }

    // Create explosion effect when effects collide
    createExplosion(x, y, color1, color2) {
        if (this.particles.length >= this.maxParticles) return;

        const particleCount = 12; // Drastically reduced from 50

        for (let i = 0; i < particleCount; i++) {
            if (this.particles.length >= this.maxParticles) break;

            const angle = (i / particleCount) * Math.PI * 2;
            const speed = 3 + Math.random() * 4;

            // Mix colors
            const useColor1 = Math.random() > 0.5;
            const color = useColor1 ? color1 : color2;

            this.particles.push(new Particle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 0.6,
                size: 6,
                color: color,
                decay: 0.035,
                glow: 5,
                type: 'circle'
            }));
        }

        // Central flash - simpler
        this.effects.push({
            type: 'flash',
            x: x,
            y: y,
            radius: 60,
            color1: color1,
            color2: color2,
            life: 0.6
        });
    }

    update(deltaTime) {
        // Update particles
        this.particles = this.particles.filter(particle => particle.update(deltaTime));

        // Update effects
        this.effects = this.effects.filter(effect => {
            effect.life -= 0.02 * deltaTime * 60;

            switch (effect.type) {
                case 'expanding-ring':
                    effect.radius += 3 * deltaTime * 60;
                    return effect.radius < effect.maxRadius;

                case 'shockwave':
                    effect.radius += effect.speed * deltaTime * 60;
                    return effect.radius < effect.maxRadius;

                case 'ground-wave':
                    effect.width += 5 * deltaTime * 60;
                    return effect.width < effect.maxWidth;

                case 'flash':
                    return effect.life > 0;
            }

            return effect.life > 0;
        });
    }

    draw(ctx) {
        // Draw effects first (behind particles)
        this.effects.forEach(effect => {
            ctx.save();
            const alpha = effect.life;
            ctx.globalAlpha = alpha;

            switch (effect.type) {
                case 'expanding-ring':
                    ctx.strokeStyle = effect.color;
                    ctx.lineWidth = 3;
                    ctx.shadowBlur = 20;
                    ctx.shadowColor = effect.color;
                    ctx.beginPath();
                    ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
                    ctx.stroke();
                    break;

                case 'shockwave':
                    const gradient = ctx.createRadialGradient(
                        effect.x, effect.y, effect.radius - 20,
                        effect.x, effect.y, effect.radius
                    );
                    gradient.addColorStop(0, 'transparent');
                    gradient.addColorStop(1, effect.color);
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = 4;
                    ctx.shadowBlur = 25;
                    ctx.shadowColor = effect.color;
                    ctx.beginPath();
                    ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
                    ctx.stroke();
                    break;

                case 'ground-wave':
                    ctx.strokeStyle = effect.color;
                    ctx.lineWidth = 4;
                    ctx.shadowBlur = 15;
                    ctx.shadowColor = effect.color;
                    ctx.beginPath();
                    ctx.moveTo(effect.x - effect.width / 2, effect.y);
                    ctx.quadraticCurveTo(
                        effect.x,
                        effect.y - 20,
                        effect.x + effect.width / 2,
                        effect.y
                    );
                    ctx.stroke();
                    break;

                case 'flash':
                    const flashGradient = ctx.createRadialGradient(
                        effect.x, effect.y, 0,
                        effect.x, effect.y, effect.radius
                    );
                    flashGradient.addColorStop(0, effect.color1);
                    flashGradient.addColorStop(0.5, effect.color2);
                    flashGradient.addColorStop(1, 'transparent');
                    ctx.fillStyle = flashGradient;
                    ctx.beginPath();
                    ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
                    ctx.fill();
                    break;
            }

            ctx.restore();
        });

        // Draw particles
        this.particles.forEach(particle => particle.draw(ctx));
    }

    // Check for effect collisions
    checkCollisions() {
        const collisions = [];
        for (let i = 0; i < this.effects.length; i++) {
            for (let j = i + 1; j < this.effects.length; j++) {
                const e1 = this.effects[i];
                const e2 = this.effects[j];

                // Only check effects from different players
                if (e1.playerId && e2.playerId && e1.playerId !== e2.playerId) {
                    const dx = e1.x - e2.x;
                    const dy = e1.y - e2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    const r1 = e1.radius || e1.width || 0;
                    const r2 = e2.radius || e2.width || 0;

                    if (distance < (r1 + r2) / 2) {
                        collisions.push({
                            x: (e1.x + e2.x) / 2,
                            y: (e1.y + e2.y) / 2,
                            color1: e1.color,
                            color2: e2.color
                        });
                    }
                }
            }
        }

        return collisions;
    }

    clear() {
        this.particles = [];
        this.effects = [];
    }
}

// Animal Renderer - Transforms hands into animal puppets
class AnimalRenderer {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;

        // Animation state
        this.animationFrames = {};
    }

    // Draw bird puppet
    drawBird(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 80 * scale;

        ctx.save();
        ctx.translate(x, y);

        // Wing flap animation
        const wingAngle = animationState.flapping ? Math.sin(Date.now() / 100) * 0.3 : 0.2;

        // Body (round)
        ctx.fillStyle = color;
        ctx.shadowBlur = 30;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Wings (triangular with animation)
        ctx.fillStyle = color;
        // Left wing
        ctx.save();
        ctx.rotate(-wingAngle);
        ctx.beginPath();
        ctx.moveTo(-size * 0.3, 0);
        ctx.lineTo(-size * 1.2, -size * 0.4);
        ctx.lineTo(-size * 0.8, size * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Right wing
        ctx.save();
        ctx.rotate(wingAngle);
        ctx.beginPath();
        ctx.moveTo(size * 0.3, 0);
        ctx.lineTo(size * 1.2, -size * 0.4);
        ctx.lineTo(size * 0.8, size * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Head
        ctx.beginPath();
        ctx.arc(0, -size * 0.5, size * 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Beak (pointed triangle)
        ctx.fillStyle = this.adjustColor(color, 1.2);
        ctx.beginPath();
        ctx.moveTo(size * 0.3, -size * 0.5);
        ctx.lineTo(size * 0.7, -size * 0.5);
        ctx.lineTo(size * 0.5, -size * 0.3);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(-size * 0.15, -size * 0.55, size * 0.08, 0, Math.PI * 2);
        ctx.arc(size * 0.15, -size * 0.55, size * 0.08, 0, Math.PI * 2);
        ctx.fill();

        // Eye pupils
        ctx.fillStyle = '#000000';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(-size * 0.15, -size * 0.55, size * 0.04, 0, Math.PI * 2);
        ctx.arc(size * 0.15, -size * 0.55, size * 0.04, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Draw dog puppet
    drawDog(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 90 * scale;

        ctx.save();
        ctx.translate(x, y);

        const tailWag = animationState.barking ? Math.sin(Date.now() / 80) * 0.4 : 0.1;

        // Body (oval)
        ctx.fillStyle = color;
        ctx.shadowBlur = 30;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.ellipse(0, size * 0.2, size * 0.7, size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head (circle)
        ctx.beginPath();
        ctx.arc(0, -size * 0.3, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Snout (rounded)
        ctx.fillStyle = this.adjustColor(color, 0.8);
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.1, size * 0.35, size * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ears (floppy triangles)
        ctx.fillStyle = color;
        // Left ear
        ctx.beginPath();
        ctx.moveTo(-size * 0.4, -size * 0.5);
        ctx.lineTo(-size * 0.7, -size * 0.2);
        ctx.lineTo(-size * 0.3, -size * 0.2);
        ctx.closePath();
        ctx.fill();

        // Right ear
        ctx.beginPath();
        ctx.moveTo(size * 0.4, -size * 0.5);
        ctx.lineTo(size * 0.7, -size * 0.2);
        ctx.lineTo(size * 0.3, -size * 0.2);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(-size * 0.2, -size * 0.35, size * 0.1, 0, Math.PI * 2);
        ctx.arc(size * 0.2, -size * 0.35, size * 0.1, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        ctx.fillStyle = '#000000';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(-size * 0.2, -size * 0.35, size * 0.05, 0, Math.PI * 2);
        ctx.arc(size * 0.2, -size * 0.35, size * 0.05, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(0, -size * 0.05, size * 0.08, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        ctx.strokeStyle = color;
        ctx.lineWidth = size * 0.15;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;
        ctx.save();
        ctx.translate(size * 0.6, size * 0.3);
        ctx.rotate(tailWag);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(size * 0.2, -size * 0.3, size * 0.3, -size * 0.5);
        ctx.stroke();
        ctx.restore();

        // Mouth (if barking)
        if (animationState.barking) {
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.15, 0, Math.PI);
            ctx.fill();
        }

        ctx.restore();
    }

    // Draw rabbit puppet
    drawRabbit(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 85 * scale;

        ctx.save();
        ctx.translate(x, y);

        const bounce = animationState.hopping ? Math.abs(Math.sin(Date.now() / 150)) * 15 : 0;
        ctx.translate(0, -bounce);

        // Body (round and fluffy)
        ctx.fillStyle = color;
        ctx.shadowBlur = 30;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.arc(0, size * 0.2, size * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Head (smaller circle)
        ctx.beginPath();
        ctx.arc(0, -size * 0.3, size * 0.45, 0, Math.PI * 2);
        ctx.fill();

        // Ears (long ovals)
        const earWiggle = animationState.hopping ? Math.sin(Date.now() / 100) * 0.1 : 0;

        // Left ear
        ctx.save();
        ctx.translate(-size * 0.25, -size * 0.6);
        ctx.rotate(-0.3 + earWiggle);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.15, size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Inner ear
        ctx.fillStyle = this.adjustColor(color, 0.7);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.08, size * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Right ear
        ctx.fillStyle = color;
        ctx.save();
        ctx.translate(size * 0.25, -size * 0.6);
        ctx.rotate(0.3 - earWiggle);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.15, size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Inner ear
        ctx.fillStyle = this.adjustColor(color, 0.7);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.08, size * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(-size * 0.18, -size * 0.32, size * 0.12, 0, Math.PI * 2);
        ctx.arc(size * 0.18, -size * 0.32, size * 0.12, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        ctx.fillStyle = '#000000';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(-size * 0.18, -size * 0.32, size * 0.06, 0, Math.PI * 2);
        ctx.arc(size * 0.18, -size * 0.32, size * 0.06, 0, Math.PI * 2);
        ctx.fill();

        // Nose (pink triangle)
        ctx.fillStyle = this.adjustColor(color, 1.3);
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.15);
        ctx.lineTo(-size * 0.08, -size * 0.05);
        ctx.lineTo(size * 0.08, -size * 0.05);
        ctx.closePath();
        ctx.fill();

        // Whiskers
        ctx.strokeStyle = this.adjustColor(color, 1.5);
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        // Left whiskers
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-size * 0.1, -size * 0.1 + i * size * 0.05);
            ctx.lineTo(-size * 0.5, -size * 0.15 + i * size * 0.05);
            ctx.stroke();
        }
        // Right whiskers
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(size * 0.1, -size * 0.1 + i * size * 0.05);
            ctx.lineTo(size * 0.5, -size * 0.15 + i * size * 0.05);
            ctx.stroke();
        }

        // Fluffy tail
        if (!animationState.hopping) {
            ctx.fillStyle = color;
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(size * 0.5, size * 0.4, size * 0.25, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    // Helper to adjust color brightness
    adjustColor(color, factor) {
        // Simple brightness adjustment
        const hex = color.replace('#', '');
        const r = Math.min(255, Math.floor(parseInt(hex.substring(0, 2) || hex.substring(1, 2), 16) * factor));
        const g = Math.min(255, Math.floor(parseInt(hex.substring(2, 4) || hex.substring(1, 2), 16) * factor));
        const b = Math.min(255, Math.floor(parseInt(hex.substring(4, 6) || hex.substring(1, 2), 16) * factor));
        return `rgb(${r}, ${g}, ${b})`;
    }

    // Main render method
    renderAnimal(puppetType, x, y, color, animationState = {}) {
        switch (puppetType) {
            case 'bird':
                this.drawBird(x, y, color, 1, animationState);
                break;
            case 'dog':
                this.drawDog(x, y, color, 1, animationState);
                break;
            case 'rabbit':
                this.drawRabbit(x, y, color, 1, animationState);
                break;
            default:
                // Draw a simple placeholder for "none" state
                this.ctx.save();
                this.ctx.fillStyle = color;
                this.ctx.globalAlpha = 0.3;
                this.ctx.shadowBlur = 20;
                this.ctx.shadowColor = color;
                this.ctx.beginPath();
                this.ctx.arc(x, y, 30, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.restore();
                break;
        }
    }
}

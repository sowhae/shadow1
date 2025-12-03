// Animal Renderer - Transforms hands into animal puppets
class AnimalRenderer {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;

        // Animation state
        this.animationFrames = {};
    }

    // Draw bird puppet - optimized
    drawBird(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 60 * scale;

        ctx.save();
        ctx.translate(x, y);

        // Wing flap animation
        const wingAngle = animationState.flapping ? Math.sin(Date.now() / 100) * 0.3 : 0.15;

        // Minimal shadow for performance
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillStyle = color;

        // Body (round) - single draw
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Wings - simplified
        ctx.shadowBlur = 0;
        // Left wing
        ctx.save();
        ctx.rotate(-wingAngle);
        ctx.beginPath();
        ctx.moveTo(-size * 0.2, 0);
        ctx.lineTo(-size * 0.8, -size * 0.3);
        ctx.lineTo(-size * 0.6, size * 0.1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Right wing
        ctx.save();
        ctx.rotate(wingAngle);
        ctx.beginPath();
        ctx.moveTo(size * 0.2, 0);
        ctx.lineTo(size * 0.8, -size * 0.3);
        ctx.lineTo(size * 0.6, size * 0.1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Head
        ctx.beginPath();
        ctx.arc(0, -size * 0.4, size * 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Beak - simpler
        ctx.fillStyle = this.adjustColor(color, 1.3);
        ctx.beginPath();
        ctx.moveTo(size * 0.2, -size * 0.4);
        ctx.lineTo(size * 0.5, -size * 0.35);
        ctx.lineTo(size * 0.2, -size * 0.3);
        ctx.closePath();
        ctx.fill();

        // Eyes - combined
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-size * 0.1, -size * 0.45, size * 0.06, 0, Math.PI * 2);
        ctx.arc(size * 0.1, -size * 0.45, size * 0.06, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Draw dog puppet - optimized
    drawDog(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 60 * scale;

        ctx.save();
        ctx.translate(x, y);

        // Minimal shadow
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillStyle = color;

        // Body - simplified circle
        ctx.beginPath();
        ctx.arc(0, size * 0.1, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.beginPath();
        ctx.arc(0, -size * 0.25, size * 0.35, 0, Math.PI * 2);
        ctx.fill();

        // Ears - simpler
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-size * 0.3, -size * 0.4);
        ctx.lineTo(-size * 0.5, -size * 0.2);
        ctx.lineTo(-size * 0.2, -size * 0.2);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(size * 0.3, -size * 0.4);
        ctx.lineTo(size * 0.5, -size * 0.2);
        ctx.lineTo(size * 0.2, -size * 0.2);
        ctx.closePath();
        ctx.fill();

        // Eyes - combined
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-size * 0.15, -size * 0.28, size * 0.07, 0, Math.PI * 2);
        ctx.arc(size * 0.15, -size * 0.28, size * 0.07, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(0, -size * 0.12, size * 0.06, 0, Math.PI * 2);
        ctx.fill();

        // Tail - simpler
        const tailWag = animationState.barking ? Math.sin(Date.now() / 80) * 0.3 : 0.1;
        ctx.strokeStyle = color;
        ctx.lineWidth = size * 0.12;
        ctx.lineCap = 'round';
        ctx.save();
        ctx.translate(size * 0.45, size * 0.2);
        ctx.rotate(tailWag);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(size * 0.25, -size * 0.3);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
    }

    // Draw rabbit puppet - optimized
    drawRabbit(x, y, color, scale = 1, animationState = {}) {
        const ctx = this.ctx;
        const size = 60 * scale;

        ctx.save();
        ctx.translate(x, y);

        const bounce = animationState.hopping ? Math.abs(Math.sin(Date.now() / 150)) * 10 : 0;
        ctx.translate(0, -bounce);

        // Minimal shadow
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillStyle = color;

        // Body
        ctx.beginPath();
        ctx.arc(0, size * 0.15, size * 0.45, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.beginPath();
        ctx.arc(0, -size * 0.25, size * 0.35, 0, Math.PI * 2);
        ctx.fill();

        // Ears - simplified
        ctx.shadowBlur = 0;
        const earWiggle = animationState.hopping ? Math.sin(Date.now() / 100) * 0.08 : 0;

        // Left ear
        ctx.save();
        ctx.translate(-size * 0.18, -size * 0.5);
        ctx.rotate(-0.2 + earWiggle);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.1, size * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Right ear
        ctx.save();
        ctx.translate(size * 0.18, -size * 0.5);
        ctx.rotate(0.2 - earWiggle);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.1, size * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Eyes - combined
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-size * 0.13, -size * 0.27, size * 0.08, 0, Math.PI * 2);
        ctx.arc(size * 0.13, -size * 0.27, size * 0.08, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = this.adjustColor(color, 1.3);
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.12);
        ctx.lineTo(-size * 0.05, -size * 0.05);
        ctx.lineTo(size * 0.05, -size * 0.05);
        ctx.closePath();
        ctx.fill();

        // Whiskers - simplified, no loop
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-size * 0.08, -size * 0.08);
        ctx.lineTo(-size * 0.35, -size * 0.1);
        ctx.moveTo(size * 0.08, -size * 0.08);
        ctx.lineTo(size * 0.35, -size * 0.1);
        ctx.stroke();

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

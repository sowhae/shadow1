# Hand Gesture Puppet Battle System

An interactive webcam-based battle game where players use hand gestures to control puppet characters and unleash special abilities with stunning visual effects.

## Features

### 🎭 Puppet Types
- **Bird** 🐦 - Formed by extending thumb and index finger (beak shape)
- **Dog** 🐕 - Formed by extending index, middle, and ring fingers
- **Rabbit** 🐰 - Formed by extending index and middle fingers in V-shape (ears)

### ⚡ Special Abilities
Each puppet has a unique ability triggered by specific gestures:

- **Wing Flare** (Bird) - Pinch thumb and index finger together to unleash a radial burst of star particles
- **Bark Pulse** (Dog) - Show two fingers to create expanding shockwave rings
- **Ground Ripple** (Rabbit) - Make a fist and move hand upward (hop motion) to create ground waves

### 🎮 Battle Mechanics
- **Two-player support** - Both players can battle simultaneously
- **Cooldown system** - Each ability has a 2-second cooldown
- **Effect collision detection** - When effects from different players overlap, they create spectacular color-mix explosions
- **Real-time hand tracking** - Powered by MediaPipe Hands for accurate gesture recognition

### 🎨 Visual Effects
- **Neon silhouettes** - Hand outlines rendered with glowing neon strokes
- **Particle systems** - Dynamic particle effects for each ability type
- **Additive color mixing** - Cyan (Player 1) and Magenta (Player 2) effects blend to create white explosions
- **Neutral canvas** - Dark gradient background with subtle grid pattern
- **Hand detection overlay** - Small preview window showing detected hand landmarks

### 📊 UI Elements
- **Player panels** - Display current puppet type and ability status
- **Cooldown indicators** - Visual bars showing ability availability
- **Hand outline overlay** - Real-time visualization of detected hand landmarks

## Technology Stack

- **HTML5 Canvas** - For rendering graphics and effects
- **MediaPipe Hands** - For hand tracking and landmark detection
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **CSS3** - For styling and UI effects

## File Structure

```
├── index.html              # Main HTML structure
├── style.css              # Styling and UI design
├── main.js                # Application entry point
├── gestureRecognition.js  # Hand tracking and gesture classification
├── particles.js           # Particle system and visual effects
└── battle.js              # Game logic and battle system
```

## How It Works

### Gesture Recognition Pipeline
1. **Hand Detection** - MediaPipe Hands detects up to 2 hands and provides 21 landmarks per hand
2. **Puppet Classification** - Analyzes finger extension states to classify puppet type
3. **Gesture Detection** - Monitors finger positions and hand motion to detect ability triggers
4. **Ability Activation** - When a valid gesture is detected and cooldown is ready, ability activates

### Puppet Classification Logic

**Bird Detection:**
- Thumb extended + Index extended
- Other fingers closed
- Resembles a bird's beak

**Rabbit Detection:**
- Index extended + Middle extended
- Wide V-shape separation (>0.15 units)
- Resembles rabbit ears

**Dog Detection:**
- Index + Middle + Ring extended
- Pinky closed
- Forms a dog-like silhouette

### Ability Detection Logic

**Pinch (Wing Flare):**
- Distance between thumb tip and index tip < 0.05 units
- Triggers radial star particle burst

**Two-Finger (Bark Pulse):**
- Index and middle extended
- Ring and pinky closed
- Triggers expanding shockwave rings

**Hop (Ground Ripple):**
- Hand in fist position (4+ fingers closed)
- Upward velocity detected (y < -0.015)
- Triggers ground wave effects

## Usage

1. Open `index.html` in a modern web browser (Chrome, Firefox, or Edge recommended)
2. Allow camera access when prompted
3. Show your hands to the camera
4. Form different hand shapes to switch between puppet types
5. Execute gestures to activate abilities
6. Battle with a friend by both showing hands simultaneously!

## Browser Requirements

- **Camera access** required
- **Modern browser** with MediaPipe support
- **JavaScript** enabled
- **Internet connection** for MediaPipe CDN

## Performance Tips

- Good lighting improves hand detection accuracy
- Keep hands clearly visible to the camera
- Avoid cluttered backgrounds
- Make distinct, clear hand shapes
- Hold gestures steady for best results

## Credits

Built with:
- [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html) by Google
- HTML5 Canvas API
- Modern JavaScript (ES6+)

## License

This project is open source and available for educational and personal use.

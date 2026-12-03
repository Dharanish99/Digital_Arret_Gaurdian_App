# Guardian — Digital Arrest Protection System

[**Placement and demo guide**](docs/PLACEMENT_GUIDE.md)

Guardian is an elite mobile security application built with React Native and Expo. It is designed to protect users against "Digital Arrest" fraud by monitoring the acoustic environment for red-flag phrases and providing a critical intervention system.

## 🛡️ Key Features

- **Setup & Trust Protocol**: Seamless onboarding to configure a trusted contact who will be alerted in case of a threat.
- **Passive Monitoring**: A futuristic, shield-themed dashboard that monitors for scams in real-time with zero performance drag.
- **AI-Powered Analysis**: Simulated high-fidelity acoustic fingerprinting and pattern matching (connected via N8N Webhook).
- **Critical Intervention System**: A high-authority alert screen featuring:
    - High-probability fraud detection alerts.
    - Risk score calculation (0-100).
    - Staggered coercion marker detection.
    - Aggressive haptic feedback for cognitive interruption.
    - Instant automated alert dispatched to a trusted contact.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn
- Expo Go app on your mobile device (iOS or Android)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dharanish99/Digital_Arret_Gaurdian_App.git
   cd Digital_Arret_Gaurdian_App
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the App

1. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

2. **Open the app:**
   - **Android**: Press `a` in the terminal or scan the QR code with any QR scanner.
   - **iOS**: Scan the QR code using the System Camera app.

## 🧪 Demo Mode

The app includes a "Wizard of Oz" demo sequence for mock demonstrations:
1. Complete the **Secure Setup**.
2. On the **Dashboard**, tap the **Trusted Contact Card** at the bottom (this is a hidden trigger).
3. Experience the full analysis and intervention flow.

## 🛠️ Configuration

To connect a real webhook for audio analysis, update the `N8N_WEBHOOK_URL` in `webhook.js`:

```javascript
const N8N_WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/scam-analysis';
```

## 🎨 Design System

Built with a premium, near-black aesthetic featuring:
- **Emerald**: Success and safe states.
- **Crimson/Amber**: Layered threat alerts.
- **Sapphire**: Action-oriented CTAs.

---

*Secured by Guardian Protocol · v1.0*

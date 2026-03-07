# Cognitive EV Charging HMI System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/Vite-4-purple.svg)](https://vitejs.dev/)

A professional-grade, **Cognitive Human-Machine Interface (HMI)** for next-generation EV charging infrastructure. This system leverages adaptive behavioral detection and multimodal interaction to provide a seamless charging experience for all demographics.

---

## 1. Project Overview

The **Cognitive EV Charging HMI System** is a high-fidelity simulation of a voice-enabled EV charging kiosk. It was built to demonstrate how advanced cognitive analysis and multimodal interaction (Voice + Touch) can simplify complex user journeys in public infrastructure.

### Why was it built?
- **Kiosk Simulation**: To provide a realistic testing ground for EV charging user interfaces.
- **Voice-Controlled Interface**: To explore hands-free interaction in outdoor/rugged environments.
- **Human-Machine Interface (HMI)**: To study how users interact with machines using modern web technologies.
- **Accessibility**: To implement a system that adapts to the user's proficiency level in real-time.

---

## 2. System Architecture

The system is built on a **Multimodal Interaction Framework** developed with React and Vite. It separates logic into modular components and specialized engines:

- **React Component Architecture**: Modular screens for Welcome, Authentication, Mode Selection, and Charging.
- **Behavioral Engine**: Monitors interaction time and patterns to calculate a proficiency factor ($P$), dynamically adjusting the UI (e.g., shifting to Elderly or Guided mode).
- **Voice Recognition Integration**: Deep integration of the **Web Speech API** for background listening and intent recognition.
- **Navigation Flow**: Context-aware routing using React Router, synchronized with voice and physical interactions.
- **Guided Tutorial System**: A specialized path that uses video and automated voice prompts to mentor first-time users.

---

## 3. Application Flow

The system employs a timed, automated sequence to ensure users are never left without guidance.

### Startup Sequence (HomeScreen)
1.  **Launch**: App starts on the root path `/`.
2.  **5s Wait**: Initial silence for the user to settle.
3.  **Voice Message 1**: "Welcome to EV Charging Station."
4.  **5s Wait**: Buffer for acknowledgment.
5.  **Voice Message 2**: "Are you a first time user? Say or press Yes or No."
6.  **5s Wait**: Listening window for user input.
7.  **Fallback Trigger**: If no response is detected:
    -   Speak: "No response detected. Guided mode will be activated in 3...2...1..."
    -   **Action**: Automatically navigates to **Guided Tutorial Mode**.

---

## 4. User Journeys

The HMI distinguishes between two primary user profiles to optimize the charging experience.

### 4.1. First-Time User Flow
- **Entry**: Welcome screen fallback or manual "Yes" selection.
- **Guidance**: Automated voice guidance activated immediately.
- **Mentorship**: Mandatory Guided Tutorial Video.
- **Authentication**: NFC/Mobile validation.
- **Charging Path**: Automatically proceeds to **Normal Charging Mode**.
    > [!IMPORTANT]
    > **Rule**: First-time users are restricted to Normal Charging to prioritize battery health and safety during their first interaction.

### 4.2. Returning User Flow (Expert Path)
- **Entry**: Manual "No" selection from Welcome screen.
- **Mode Select**: User chooses between **Normal Charging** and **Fast Charging**.
- **Efficiency**: Voice commands ("Fast Charging") trigger the exact same logic as manual buttons, including haptics and specific speech feedback.

---

## 5. Voice Command System

The system implements a robust interaction model using the **Web Speech API**.

### Supported Commands
| Command | Action |
|---------|--------|
| "Yes" / "No" | Confirms user proficiency or stop charging actions |
| "Start Charging" | Navigates to mode selection from the home screen |
| "Authenticate" | Validates the current PIN (Strict 10-digit rule) |
| "Fast Charging" | Selects high-speed charging (Returning users only) |
| "Normal Charging" | Selects balanced charging mode |
| "Stop Charging" | Triggers the emergency stop confirmation |
| "Go Back" | Navigates to the previous screen |

### Technical Details
- **Voice Recognition (STT)**: Continuous background listening with intent parsing.
- **Voice Feedback (TTS)**: Using `SpeechSynthesisUtterance` for instructional prompts.
- **Welcome Lock**: A 20-second non-interruptible lock prevents voice lifecycle events from canceling the initial welcome timers.

---

## 6. Key Features

- **Multimodal Hybrid Interaction**: Seamlessly switch between voice commands and high-glow touch targets.
- **Automated Welcome Sequence**: Intelligent fallback to guided mode if the user is hesitant.
- **Cognitive Adaptation**: Real-time UI adjustment based on interaction speed (Elderly, Guided, Expert modes).
- **Secure Authentication**: Simulation of NFC and mobile-based PIN validation (10-digit requirement).
- **Global Mic Handling**: Centralized microphone status management with visual feedback.
- **Integrated SMS Dashboard**: simulated real-time notifications for charging progress (80% alerts).

---

## 7. Technical Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | Core UI Framework & Component Architecture |
| **Vite** | Modern Frontend Build Tool |
| **JavaScript (ES6+)** | Application Logic & State Management |
| **Web Speech API** | Voice Recognition & Synthesis |
| **Framer Motion** | Premium UI Transitions & Animations |
| **Tailwind CSS** | Utility-first Design & Layout |
| **Lucide React** | Modern Iconography |
| **React Router** | Single Page Application Navigation |

---

## 8. Installation & Setup

To run the EV Charging Station HMI locally:

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Yallappagouda/HMI_EV_CHARGING.git
   cd HMI_EV_CHARGING
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Production Build**
   ```bash
   npm run build
   ```

---

## 9. Deployment

This project is optimized for deployment on modern cloud platforms.

- **Vercel/Netlify**: Push to the `main` branch to trigger an automatic deployment.
- **Live URL**: [[ev-charging-rouge.vercel.app](https://ev-charging-rouge.vercel.app](https://ev-hmi.vercel.app/)/)

---

## 10. Future Improvements

- **AI-Based Intent Analysis**: Moving beyond keyword matching to natural language understanding.
- **Real Hardware Integration**: Connecting to OCPP (Open Charge Point Protocol) backends.
- **Payment Gateway**: Integration with Stripe or PayPal for real billing cycles.
- **Analytics Dashboard**: Aggregated data on charger usage and user interactions.
- **Multi-Vehicle Support**: Profiles for multiple EVs with specific battery curves.

---

## 11. Screenshots



| Welcome Screen 
"""<img width="886" height="767" alt="image" src="https://github.com/user-attachments/assets/4441f8f0-ac7e-4456-a1b5-29d738cf3c47" />"""
| Authentication 
"""<img width="1013" height="614" alt="image" src="https://github.com/user-attachments/assets/76da3299-1adc-4a61-8dc6-00dcfb6ec4be" />"""
| Charging Mode 
"""<img width="1183" height="613" alt="image" src="https://github.com/user-attachments/assets/ebd98786-65f2-4792-a55d-800fec54797f" />"""
| Guided Tutorial 
"""<img width="1220" height="830" alt="image" src="https://github.com/user-attachments/assets/8ce111be-756b-4305-86f2-fa23f1db4867" />"""
| Charging Screen
"""<img width="988" height="855" alt="image" src="https://github.com/user-attachments/assets/b803d785-84b4-4ed3-ab30-a0b32aa8b6e1" />"""
| payment Screen
"""<img width="612" height="689" alt="image" src="https://github.com/user-attachments/assets/0cd63b96-0d24-4361-a912-7dd9b75378ef" />"""



---

## 12. Developer Notes

- **Voice Recognition Lifecycle**: The microphone runs continuously in the background. It is automatically paused during system speech to prevent feedback loops.
- **WelcomeLock System**: Implemented in `App.jsx`, this `useRef` prevents `clearSequence()` from canceling the startup timers during the critical first 20 seconds.
- **Kiosk-style UI**: The interface uses high-contrast colors and large touch targets (Z-pattern layout) suitable for outdoor glare and diverse lighting.

---

## 13. License & Versioning

Distributed under the MIT License.
**Version**: 1.6.0 | **Last Updated**: 2026-03-07

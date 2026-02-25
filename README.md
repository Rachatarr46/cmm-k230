# CMM-K230 Development Board

**AI-Powered RISC-V Development Board**

![CMM-K230 Board](web/public/k230-k.png)

---

## 🎯 Board Creator & Attribution

**The CMM-K230 board is designed and developed by [Chiagmai Maker](https://chiangmaimaker.com/)**

This project is a collaboration between:
- **Chiagmai Maker** - Board designer and creator
- **วิทยาลัยเทคนิคลำพูน (Lamphun Technical College)** - Training workshop partner

### Special Thanks
- All contributors at Chiagmai Maker for developing this innovative AI development board
- Lamphun Technical College for supporting AI Robot Car training workshops
- The open-source community for tools and resources

---

## 📋 Overview

The CMM-K230 is a powerful AI development board based on the CanMV K230 AI SoC, designed for education, robotics, and AI-powered applications. It features a dual-core RISC-V processor with dedicated AI acceleration, making it perfect for computer vision, machine learning, and IoT projects.

### Official Website
Visit the live website: [https://cmm-k230.chiangmaimaker.com/](https://cmm-k230.chiangmaimaker.com/)

---

## ✨ Key Features

- **🚀 AI Performance**: 6 TOPS KPU AI Accelerator with real-time inference
- **⚡ Processing Power**: Dual-core RISC-V 64-bit at 1.6GHz + 800MHz
- **💾 Memory**: 1024MB LPDDR4 high-speed memory
- **🎥 Video Capabilities**: 4K @ 30fps with H.264/H.265 encoding
- **🔌 Connectivity**: 12 GPIO pins, WiFi, Ethernet, USB
- **🤖 AI Models Support**: YOLO, MobileNet, ResNet, CNN & Transformers

---

## 🎓 Video Tutorials

### AI Robot Car Training Workshop
**[การจัดอบรม Ai Robot Car - CMM-K230 ที่วิทยาลัยเทคนิคลำพูน](https://youtu.be/4JbH8UAKBJk)**

[![AI Robot Car Workshop](https://img.youtube.com/vi/4JbH8UAKBJk/maxresdefault.jpg)](https://youtu.be/4JbH8UAKBJk)

### Web Tutorial for CMM-K230 Board
**[แนะนำการใช้งานเว็บสำหรับบอร์ด CMM-K230](https://youtu.be/rfEpIeb5OTg)**

[![CMM-K230 Web Tutorial](https://img.youtube.com/vi/rfEpIeb5OTg/maxresdefault.jpg)](https://youtu.be/rfEpIeb5OTg)

---

## 📚 Tutorial Pages

This website includes comprehensive tutorials for getting started with the CMM-K230 board:

### Hardware Tutorials
- [/gpio-introduction](gpio-introduction) - General Purpose Input/Output basics
- [/i2c](i2c) - Inter-Integrated Circuit protocol
- [/spi](spi) - Serial Peripheral Interface
- [/uart](uart) - Universal Asynchronous Receiver-Transmitter

### Control & Output
- [/led-display](led-display) - LED display control
- [/pwm](pwm) - Pulse Width Modulation
- [/servo](servo) - Servo motor programming

### Advanced Topics
- [/adc](adc) - Analog-to-Digital Converter
- [/python-basics](python-basics) - Python programming for K230
- [/roboflow-labeling](roboflow-labeling) - AI dataset labeling
- [/firmware-installation](firmware-installation) - Flashing firmware
- [/canmv-ide-k230](canmv-ide-k230) - IDE setup and usage

---

## 🛠️ Tech Stack

This website is built with:

- **Framework**: [Next.js 16](https://nextjs.org/) (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase (Email + Google OAuth)
- **Deployment**: GitHub Pages
- **Icons**: Lucide React / Custom SVG

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/CMM-230-Web.git
   cd CMM-230-Web/web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the `web` directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📦 Build for Production

### Local Build
```bash
npm run build
npm run start
```

### GitHub Pages Deployment
This project is configured for GitHub Pages deployment with the base path `/CMM-230-Web`.

```bash
npm run build
# Deploy the 'out' directory to GitHub Pages
```

---

## 📂 Project Structure

```
web/
├── app/                    # Next.js app router pages
│   ├── adc/               # ADC tutorial page
│   ├── auth/              # Authentication pages
│   ├── canmv-ide-k230/    # CanMV IDE tutorial
│   ├── firmware-installation/
│   ├── gpio-introduction/
│   ├── i2c/
│   ├── led-display/
│   ├── python-basics/
│   ├── pwm/
│   ├── roboflow-labeling/
│   ├── servo/
│   ├── spi/
│   └── uart/
├── components/            # React components
│   ├── ui/               # UI components
│   ├── BentoFeatureCard.tsx
│   ├── UseCaseCard.tsx
│   └── ...
├── contexts/             # React contexts (Auth, Loading)
├── data/                 # Data files
│   ├── features.tsx
│   ├── use-cases.ts
│   ├── quick-start.ts
│   └── videos.ts
├── hooks/                # Custom React hooks
├── lib/                  # Utilities (Firebase config)
└── public/               # Static assets
    ├── k230-k.png
    ├── videos/
    └── ...
```

---

## 🔐 Authentication

This website includes Firebase Authentication with:
- **Email/Password** signup and login
- **Google OAuth** integration

To enable authentication:
1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Authentication (Email + Google providers)
3. Copy your Firebase credentials to `.env.local`
4. The auth system includes a 5-second timeout to prevent blocking

---

## 🌐 Features

### Responsive Design
- Mobile-first approach
- Dark/Light theme toggle
- Optimized for all screen sizes

### Interactive Components
- Animated hero section with sparkles
- Feature cards with hover effects
- Video tutorials with YouTube embed
- Parallax scrolling sections

### Performance
- Next.js 16 with Turbopack
- Static site generation
- Optimized images and assets
- Lazy loading components

---

## 📄 License

This project is developed and maintained by **Chiagmai Maker**.

The CMM-K230 board design and hardware specifications are property of Chiagmai Maker.

© 2026 Chiagmai Maker. All rights reserved.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

For questions about the CMM-K230 board:
- **Website**: [https://cmm-k230.chiangmaimaker.com/](https://cmm-k230.chiangmaimaker.com/)
- **Email**: contact@chiangmaimaker.com

For issues with this website:
- Open an issue on GitHub
- Check the [tutorial pages](#-tutorial-pages) for documentation

---

## 🙏 Acknowledgments

- **CanMV** for the K230 AI SoC
- **Next.js** team for the amazing framework
- **Firebase** for authentication services
- **Tailwind CSS** for the utility-first CSS framework
- All contributors and supporters of the project

---

**Made with ❤️ by Chiagmai Maker**

*Empowering innovation through AI and embedded systems education*

# AskFlow

แอปพลิเคชันสำหรับครีเอเตอร์ในการรับคำถามและทิปจากผู้ชม

## Features

- 📝 รับคำถามจากผู้ชม
- 💰 ระบบทิปเพื่อดันคำถาม
- 📊 แดชบอร์ดสำหรับครีเอเตอร์
- 🔐 ระบบล็อกอินด้วย Google และ LINE
- 📱 Responsive Design

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Container**: Docker + Nginx

## Quick Start

### Development Mode

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Production with Docker

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build and run manually
docker build -t askflow .
docker run -p 3000:80 askflow
```

## Project Structure

```
askflow/
├── src/
│   ├── components/
│   │   ├── CreatorPublicPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── CreatorDashboard.jsx
│   │   ├── QuestionCard.jsx
│   │   ├── Logo.jsx
│   │   └── Icons.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Docker Commands

```bash
# Build image
docker build -t askflow .

# Run container
docker run -p 3000:80 askflow

# Stop container
docker stop askflow-app

# Remove container
docker rm askflow-app

# Remove image
docker rmi askflow
```

## Environment Variables

No environment variables required for basic functionality.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT 
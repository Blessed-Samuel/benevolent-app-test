# Benevolent Webapp

A modern Next.js web application template with TypeScript and Tailwind CSS, designed for scalable and responsive web apps.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat\&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Blue?style=flat\&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=flat\&logo=tailwind-css)

## Features

* Component-based architecture
* Dark/Light theme support
* Responsive design
* TypeScript for type safety
* Tailwind CSS for styling

## Getting Started

### Prerequisites

* Node.js >= 18.x
* npm >= 9.x

### Installation

Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd benevolent-webapp-test
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Layout components
│   └── sections/          # Page sections
├── constants/             # App constants and data
├── hooks/                 # Custom React hooks
└── types/                 # TypeScript definitions
```

## Scripts

* `npm run dev` – start development server
* `npm run build` – build for production
* `npm run start` – run production build
* `npm run lint` – lint the codebase

## Tech Stack

* **Framework**: Next.js 15
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **Icons**: React Icons

## Contributing

If you'd like to contribute, please fork the repository and create a pull request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

# Quiz Website

A responsive quiz website built with Next.js 15, TypeScript, and Tailwind CSS featuring multiple-choice questions, timer functionality, and comprehensive results.

## Features

- **Hero Page**: Full-screen introduction with feature cards and prominent CTA
- **Quiz Interface**: Clean MCQ display with radio buttons
- **Navigation**: Next/Back buttons plus clickable question numbers
- **Question Navigation Bar**: Color-coded highlighting (green=answered, blue=current)
- **State Management**: Answers saved during navigation
- **Timer**: 10-minute countdown with auto-submission
- **Results Page**: Detailed score breakdown with question review
- **Responsive Design**: Mobile-friendly layout

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Icons**: Lucide React

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:3000 in your browser

## Netlify Deployment

### Method 1: Git Repository (Recommended)

1. Push your code to GitHub, GitLab, or Bitbucket
2. Connect your repository to Netlify
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
4. Deploy

### Method 2: Drag and Drop

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag the entire project folder to Netlify

### Method 3: Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login and deploy:
   ```bash
   netlify login
   netlify deploy
   ```

## Configuration

The project is pre-configured for Netlify deployment with:
- `next.config.ts` - Static export configuration
- `netlify.toml` - Netlify build settings
- Optimized for static hosting

## Notes

- The quiz uses hardcoded sample data (8 questions)
- All functionality runs client-side (no server requirements)
- Images are optimized for static deployment
- Fully responsive design works on all devices
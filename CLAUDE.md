# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Turbopack (runs on http://localhost:3000)
- `npm run build` - Build production application
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code linting

## Architecture & Tech Stack

This is a Next.js 15 application using the App Router with TypeScript and Tailwind CSS 4:

- **Framework**: Next.js 15 with App Router architecture
- **Styling**: Tailwind CSS 4 with PostCSS
- **UI Components**: Headless UI, Heroicons
- **Data Fetching**: TanStack React Query
- **Tables**: TanStack React Table
- **Fonts**: Geist font family (Sans & Mono) via next/font/google
- **Development**: Uses Turbopack for faster builds

## Project Structure

- `src/app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist fonts configuration
  - `page.tsx` - Home page component
- `src/styles/` - Global CSS files (moved from `src/app/globals.css`)

## Key Configuration

- TypeScript path mapping: `@/*` maps to `./src/*`
- ESLint configured with Next.js config
- Strict TypeScript configuration enabled
- PostCSS configured for Tailwind CSS processing
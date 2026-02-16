# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HookHub is a Next.js 16 application using the App Router architecture, React 19, TypeScript, and Tailwind CSS v4.

## Development Commands

- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

**App Router Structure**
- Uses Next.js App Router (not Pages Router)
- Root layout: `app/layout.tsx` - defines global HTML structure and fonts
- Pages: `app/page.tsx` - home page and entry point
- Global styles: `app/globals.css` - Tailwind directives and global CSS

**TypeScript Configuration**
- Path alias: `@/*` maps to project root (e.g., `@/app/components`)
- Strict mode enabled

**Styling**
- Tailwind CSS v4 (note: different configuration and features from v3)
- Geist Sans and Geist Mono fonts loaded via `next/font/google`

## Key Considerations

- This is a fresh Next.js 16 project - no testing framework, API routes, or additional pages are configured yet
- When adding new routes, use the App Router file conventions (`app/route-name/page.tsx`)
- Server Components are the default; use `"use client"` directive when client-side interactivity is needed

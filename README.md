# Aventus Frontend Task

This project was developed as part of the React Developer interview assignment for Aventus Informatics.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Features

- Theme configuration support
- Clean and modular component structure
- styling using Tailwind CSS

## Project Setup

Follow these steps to run the project locally.

## Project Overview

The application is built using a configuration-based approach where:

- Pages, Themes, Navigation, UI Sections are defined inside a single configuration file (AppConfigContext.ts).
- This allows the UI to be easily modified without changing core application logic.

## Features

- Config-driven page structure
- Dynamic theme switching (Light / Dark)
- Centralized application configuration
- Reusable layout structure
- Context API for global configuration access
- Mock data for products and profile

## Theme System

Themes are defined in the configuration file.
Example:
themes: [
{
id: "dark",
name: "Dark",
colors: {
primary: "#E8FF47",
background: "#0A0A0A",
foreground: "#F5F5F5",
border: "rgba(255,255,255,0.1)"
}
}
]

The active theme updates CSS variables dynamically:

--color-primary
--color-bg
--color-foreground
--color-border

These variables are applied globally using document.documentElement.

## Pages Configuration

Pages are also defined inside the configuration:

pages: [
{
id: "home",
path: "/",
label: "Home",
element: Home
}
]

Routes are automatically generated in App.tsx
This makes the application fully scalable and configuration driven.

# Professional Design System (MVP)

A scalable and maintainable Design System built with:

- React
- Vite
- TypeScript (strict mode)
- CSS Variable Token Architecture

---

## 🎯 Purpose

This project demonstrates how to build a minimal yet scalable design system foundation using:

- Primitive & Semantic Design Tokens
- Typed and reusable components
- ForwardRef support
- Dark Mode theming
- Separation of concerns

---

## 🏗 Architecture

- `tokens/` → Design Tokens (primitive + semantic)
- `components/` → Reusable typed components
- `styles/` → Global & layout styles
- Barrel export pattern for clean imports

---

## 🎨 Design Token Strategy

- Primitive tokens → raw values (colors, spacing, typography)
- Semantic tokens → meaningful references (primary, background, text)

This approach enables easy rebranding and theme scalability.

---

## 🌗 Theming

Dark mode is implemented using attribute-based theming:

[data-theme="dark"]

This keeps the solution dependency-free and performant.

---

## 🧩 Components

- Button (variant, size, fullWidth)
- Input (error state)
- Card
- Badge

All components are fully typed and support native HTML props.

---

## 🚀 Run Project

```bash
npm install
npm run dev
```

# Team Task Manager

A React + Redux team dashboard for managing shared tasks with protected routes, authentication, CRUD operations, filters, and local storage persistence.

## Features

- Login and register flow with Redux-managed auth state
- Protected dashboard route using React Router
- Create, edit, delete, and update task status
- Task filtering by `All`, `Pending`, and `Completed`
- User-specific task visibility
- Local storage persistence for auth and tasks
- Performance optimizations using `React.memo`, `useCallback`, and `useMemo`

## Demo Login

- Email: `demo@teamflow.app`
- Password: `password123`

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Suggested Git Workflow

1. Initialize a GitHub repository for this folder.
2. Let each teammate work on a separate branch.
3. Open pull requests for every feature branch.
4. Review at least one teammate PR before merging.
5. Keep commits small and meaningful to reach the rubric target.

## Deployment

This project is ready to deploy on Vercel or Netlify as a standard Vite app.

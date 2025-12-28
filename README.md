# Authentication Frontend

Modern Next.js 15 frontend with TypeScript, TailwindCSS 4, Redux Toolkit, and Shadcn UI.

## 🚀 Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS 4** - Utility-first CSS
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **Shadcn UI** - Beautiful UI components
- **Zod** - Schema validation
- **React Hook Form** - Form handling

## 📦 Installation

```bash
cd frontend
npm install
```

## 🔧 Configuration

Create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🏃 Running the App

```bash
# Development
npm run dev

# Production build
npm run build
npm start

# Type check
npm run type-check
```

Visit: [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx          # Login page
│   │   ├── register/
│   │   │   └── page.tsx          # Register page
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard page
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── ui/                   # Shadcn UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── label.tsx
│   │   │   └── use-toast.ts
│   │   └── Providers.tsx         # Redux provider
│   ├── store/
│   │   ├── store.ts              # Redux store
│   │   ├── hooks.ts              # Typed Redux hooks
│   │   ├── slices/
│   │   │   └── authSlice.ts      # Auth state
│   │   └── services/
│   │       ├── authApi.ts        # Auth API endpoints
│   │       └── userApi.ts        # User API endpoints
│   └── lib/
│       ├── utils.ts              # Utility functions
│       └── validation.ts         # Zod schemas
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── .env.local
```

## 🎨 Features

### **Authentication**
- ✅ Login with email and password
- ✅ Register new account
- ✅ JWT token management
- ✅ Automatic token storage
- ✅ Protected routes
- ✅ Logout functionality

### **Validation**
- ✅ Client-side validation with Zod
- ✅ Server-side error handling
- ✅ Form validation with React Hook Form
- ✅ Password strength requirements:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character

### **UI/UX**
- ✅ Responsive design
- ✅ Modern UI with Shadcn components
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error messages
- ✅ Dark mode support (via Tailwind)

### **State Management**
- ✅ Redux Toolkit for global state
- ✅ RTK Query for API calls
- ✅ Automatic caching
- ✅ Optimistic updates
- ✅ Error handling

### **Role-Based Access**
- ✅ Different views for different roles
- ✅ Admin/Manager can view all users
- ✅ Employee/Instructor see limited content

## 🔑 Available Routes

| Route | Description | Access |
|-------|-------------|--------|
| `/` | Home page | Public |
| `/login` | Login page | Public |
| `/register` | Register page | Public |
| `/dashboard` | User dashboard | Protected |

## 📊 Redux Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean
  },
  authApi: {
    // RTK Query cache for auth endpoints
  },
  userApi: {
    // RTK Query cache for user endpoints
  }
}
```

## 🔐 Authentication Flow

1. **Login/Register:**
   - User submits credentials
   - API call via RTK Query
   - Response contains user data and JWT token
   - Token stored in Redux + localStorage
   - User redirected to dashboard

2. **Protected Routes:**
   - Check `isAuthenticated` in Redux
   - Redirect to `/login` if not authenticated
   - Attach token to all API requests

3. **Logout:**
   - Call logout API endpoint
   - Clear Redux state
   - Remove token from localStorage
   - Redirect to login page

## 🎭 API Integration

### **Login**
```typescript
const [login] = useLoginMutation();
await login({ email, password }).unwrap();
```

### **Register**
```typescript
const [register] = useRegisterMutation();
await register({ email, password, name }).unwrap();
```

### **Get Profile**
```typescript
const { data } = useGetProfileQuery();
// Automatically refetches on mount
```

### **Get All Users** (Admin/Manager only)
```typescript
const { data } = useGetAllUsersQuery();
// Skipped if user doesn't have permission
```

## 🎨 Customization

### **Colors**
Edit `tailwind.config.ts` to customize colors:
```typescript
theme: {
  extend: {
    colors: {
      primary: "hsl(var(--primary))",
      // ...
    }
  }
}
```

### **Validation Rules**
Edit `src/lib/validation.ts`:
```typescript
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
```

### **API URL**
Change in `.env.local`:
```bash
NEXT_PUBLIC_API_URL=https://api.yourapp.com/api
```

## 🐛 Troubleshooting

### **CORS Issues**
Make sure your backend allows requests from `http://localhost:3000`:
```typescript
// In your Express app
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### **API Connection Failed**
1. Check if backend is running on port 3000
2. Verify `NEXT_PUBLIC_API_URL` in `.env.local`
3. Check browser console for errors

### **Token Not Persisting**
1. Check localStorage in DevTools
2. Ensure `Providers` component is wrapping app
3. Check Redux DevTools for state

### **Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- [Shadcn UI](https://ui.shadcn.com/)
- [TailwindCSS](https://tailwindcss.com/)
- [Zod](https://zod.dev/)

## 🎉 Success!

Your frontend is ready! Start the backend, then run:

```bash
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) and start building! 🚀
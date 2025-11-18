# 📚 E-Kitob Frontend

A modern and user-friendly web application for an online digital book library platform. E-Kitob allows users to browse, purchase, and read digital books online with a seamless experience.

---

## 🌟 Features

### For Users
- 📖 **Browse Books** - Explore a wide collection of digital books
- 🛒 **Purchase Books** - Securely buy and access your favorite books
- 🔐 **User Authentication** - Secure login and registration system
- 📕 **PDF Viewer** - Read books directly in the browser with an integrated PDF viewer
- 💳 **Payment Integration** - Safe payment processing and transaction history
- 👤 **User Dashboard** - Manage your profile, purchased books, and payments

### For Administrators
- 📋 **Book Management** - Create, read, update, and delete books
- 👥 **User Management** - Manage user accounts and permissions
- 📊 **Dashboard** - View analytics and platform statistics
- 📑 **Reports** - Generate and view detailed reports

---

## 🚀 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React** | UI framework |
| **React Router** | Client-side routing |
| **Tailwind CSS** | Styling |
| **PostCSS** | CSS processing |
| **Axios** | HTTP client |
| **PDF.js** | PDF rendering |

---

## 📁 Project Structure

```
src/
├── api/                    # API configuration and axios setup
├── components/
│   ├── authform/          # Authentication form components
│   └── navbar/            # Navigation bar component
├── context/               # React Context (AuthContext)
├── hooks/                 # Custom React hooks
├── layouts/
│   ├── AdminLayout.js     # Admin dashboard layout
│   └── UserLayout.js      # User dashboard layout
├── pages/
│   ├── admin/
│   │   ├── books/         # Admin book management
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── reports/       # Reports page
│   │   └── users/         # User management
│   ├── auth/
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   └── user/
│       ├── books/         # User book listing
│       ├── dashboard/     # User dashboard
│       ├── payments/      # Payment history
│       └── UserBook/      # Book details and reader
├── services/
│   ├── bookService.js     # Book API endpoints
│   ├── transferService.js # Payment transfers
│   └── userService.js     # User API endpoints
├── hooks/
│   └── useRequireAuth.js  # Authentication guard hook
├── App.js                 # Main app component
├── Routers.js             # Route configuration
└── index.js               # Entry point
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-kitob-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 🔐 Authentication

The application uses a context-based authentication system (`AuthContext`) with protected routes. The `useRequireAuth` hook ensures that only authenticated users can access certain pages.

### Key Features:
- JWT token-based authentication
- Persistent user sessions
- Role-based access control (Admin/User)

---

## 📡 API Integration

The application communicates with a backend API using Axios. Configure the API base URL in `src/api/axios.js`.

### Key Services:
- **bookService.js** - CRUD operations for books
- **userService.js** - User profile and management
- **transferService.js** - Payment processing and transactions

---

## 🎨 Styling

The project uses **Tailwind CSS** for responsive and modern styling with **PostCSS** for CSS processing.

### Configuration Files:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS plugins setup

---

## 📖 Key Components

### AuthForm
Reusable authentication form component for login and registration.

### Navbar
Navigation component with user profile and menu options.

### PDFViewer
Interactive PDF reader component for viewing purchased books.

### Layouts
- **AdminLayout** - Layout for admin pages
- **UserLayout** - Layout for user pages

---

## 🔗 Routes

| Route | Component | Access |
|-------|-----------|--------|
| `/auth/login` | Login Page | Public |
| `/auth/register` | Register Page | Public |
| `/user/dashboard` | User Dashboard | Authenticated |
| `/user/books` | Browse Books | Authenticated |
| `/user/payments` | Payment History | Authenticated |
| `/user/userbook/:id` | Book Reader | Authenticated |
| `/admin/dashboard` | Admin Dashboard | Admin Only |
| `/admin/books` | Book Management | Admin Only |
| `/admin/users` | User Management | Admin Only |
| `/admin/reports` | Reports | Admin Only |

---

## 🚦 Running the Project

```bash
# Development mode with hot reload
npm start

# Build for production
npm run build

# Run tests (if configured)
npm test

# Eject configuration (one-way operation)
npm run eject
```

---

## 📦 Available Scripts

In the project directory, you can run:

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Exposes all configuration (irreversible)

---

## 🤝 Contributing

We welcome contributions to improve the E-Kitob platform. Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Sadriddin Axhmadullayev**

---

## 📧 Support & Contact

For support, please contact the development team or open an issue in the repository.

---

## 🙏 Acknowledgments

- React community for excellent documentation
- Tailwind CSS for beautiful styling utilities
- PDF.js for PDF rendering capabilities
- All contributors and users of E-Kitob

---

## 📅 Project Status

🔄 **Active Development** - Continuously improving features and user experience

---

**Happy Reading! 📚✨**

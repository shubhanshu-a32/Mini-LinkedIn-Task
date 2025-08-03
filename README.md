# Demo LinkedIn - Frontend Client

A modern social media application built with React, featuring user authentication, post creation, and profile management. This is the frontend client for a LinkedIn-inspired social networking platform.

## 🚀 Tech Stack

### Frontend Technologies
- **React 19.1.0** - Modern React with latest features and hooks
- **Vite 7.0.4** - Fast build tool and development server
- **React Router DOM 7.7.1** - Client-side routing and navigation
- **Axios 1.11.0** - HTTP client for API communication
- **Tailwind CSS 4.1.11** - Utility-first CSS framework for styling

### Backend Technologies
- **Node.js** - JavaScript runtime
- **Express.js 5.1.0** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose 8.17.0** - MongoDB object modeling
- **JWT (jsonwebtoken 9.0.2)** - Authentication tokens
- **bcrypt 6.0.0** - Password hashing
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.1** - Environment variable management

### Development Tools
- **ESLint 9.30.1** - Code linting and formatting
- **TypeScript types** - Type definitions for React
- **Vite React Plugin** - React support for Vite

## 📁 Project Structure

```
client/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Auth.jsx          # Authentication component (login/register)
│   │   ├── Home.jsx          # Main feed with posts
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Post.jsx          # Individual post component
│   │   └── Profile.jsx       # User profile page
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── index.css             # Global styles
│   └── main.jsx              # Application entry point
├── .env.local                # Environment variables
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint configuration
```

## 🛠️ Features

### Authentication
- User registration with name, email, password, and bio
- User login with email and password
- JWT-based authentication
- Protected routes
- Automatic token validation on app load

### Social Features
- Create and view posts
- User profiles with bio information
- Post feed with author information and timestamps
- Navigation between different user profiles
- Responsive design for mobile and desktop

### User Experience
- Modern, clean UI with Tailwind CSS
- Loading states and error handling
- Form validation
- Responsive navigation
- Automatic redirects after authentication

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- MongoDB database (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the client directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Start the backend server**
   ```bash
   cd ../server
   npm install
   npm start
   For that you have to clone another repo which is on backend i.e., mini-LinkedIn-backend
   ```

### Available Scripts

- `npm run dev` - Start development server (default: http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🔧 Configuration

### Environment Variables
- `VITE_API_URL` - Backend API base URL (default: http://localhost:5000/api)

### Vite Configuration
The project uses Vite with React and Tailwind CSS plugins for optimal development experience.

### ESLint Configuration
ESLint is configured with React-specific rules for code quality and consistency.

## 📱 API Endpoints

The frontend communicates with the following backend endpoints:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile
- `GET /api/auth/:userId` - Get specific user profile

### Posts
- `GET /api/post` - Get all posts
- `POST /api/post` - Create new post
- `GET /api/post/:userId` - Get posts by specific user

## 🎨 Styling

The application uses Tailwind CSS for styling with:
- Responsive design principles
- Modern color scheme
- Consistent spacing and typography
- Hover effects and transitions
- Mobile-first approach

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes
- Token validation on app initialization
- Secure API communication

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your repository to Vercel or Netlify
2. Set environment variables in the deployment platform
3. Deploy automatically on push to main branch

### Environment Variables for Production
Make sure to update `VITE_API_URL` to point to your production backend URL.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure the backend CORS configuration includes your frontend URL
2. **API Connection Issues**: Verify the `VITE_API_URL` environment variable is correct
3. **Build Errors**: Make sure all dependencies are installed with `npm install`
4. **Authentication Issues**: Check that JWT tokens are being stored and sent correctly

### Development Tips

- Use browser developer tools to debug API calls
- Check the browser console for error messages
- Verify environment variables are loaded correctly
- Ensure both frontend and backend servers are running

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.
# Mini-LinkedIn-Task

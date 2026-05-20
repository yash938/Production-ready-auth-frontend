import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {Routes,Route,BrowserRouter,} from 'react-router'
import About from './pages/About.tsx'
import Services from './pages/Services.tsx'
import Login from './pages/Login.tsx'
import Signup from './pages/Signup.tsx'
import RootLayout from './pages/RootLayout.tsx'
import UserLayout from './user/UserLayout.tsx'
import UserHome from './user/UserHome.tsx'
import UserProfile from './user/UserProfile.tsx'
import OAuthSuccess from './pages/OAuthSuccess.tsx'


createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
    <Route path='/' element={<RootLayout/>}>
      <Route index element={<App />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/services" element={<Services/>} />
      <Route path="/dashboard" element={<UserLayout/>} >
      <Route index element={<UserHome/>}/>
      <Route path='profile' element={<UserProfile/>}/>
      </Route>
      <Route path="auth/success" element={<OAuthSuccess/>}/>
      <Route path="auth/failure" element={<OAuthSuccess/>}/>
    </Route>
    </Routes>
  </BrowserRouter>
)

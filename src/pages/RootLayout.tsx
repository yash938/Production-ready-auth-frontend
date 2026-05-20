import { Outlet } from "react-router"
import Navbar from "./ui/Navbar"
import  { Toaster } from "react-hot-toast";

function RootLayout() {
  return (
    <>
    <Toaster
  position="top-center"
  reverseOrder={false}
/>
      <Navbar />
      <Outlet />
    </>
  )
}

export default RootLayout
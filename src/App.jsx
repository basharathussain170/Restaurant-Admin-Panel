import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './components/pages/Dashboard'
import Menu, { Category, FoodItems } from './components/pages/Menu'
import Blogs from './components/pages/Blogs'
import Gallery from './components/pages/Gallery'
import AddGallery from './components/pages/AddGallery'
import AddBlog from "./components/pages/AddBlog";
import {
  Bookings, Catering, Orders, Customers,
  SubUsers, Payment, GenerateQR, MyProfile
} from './components/pages/OtherPages'
import MenuPage from './components/pages/MenuPage'
import AddCategory from './components/pages/AddCategory'
import AddFoodItem from './components/pages/AddFoodItem'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          {/* Menu */}
          {/* <Route path="/menu" element={<Navigate to="/menu/category" replace />} /> */}
          <Route path="/menu" element={<MenuPage />} />

          <Route path="/menu/category" element={<Category />} />
          <Route path="/menu/category/add" element={<AddCategory />} />
          <Route path="/menu/food-items" element={<FoodItems />} />
          <Route path="/menu/food-items/add" element={<AddFoodItem />} />

          {/* Other pages */}
          <Route path="/generate-qr" element={<GenerateQR />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/catering" element={<Catering />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/sub-users" element={<SubUsers />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/logout" element={<Navigate to="/" replace />} />
          <Route path="/gallery/add" element={<AddGallery />} />
          <Route path="/blogs/add" element={<AddBlog />} />
          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

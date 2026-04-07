import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MdCategory, MdFoodBank } from 'react-icons/md'
import { SectionTitle, StatCard, SearchBar, ActionButton, TableHeader, EmptyState, Tabs, Spinner, Toast } from '../ui'
// import { menuService } from '../../services'  // Uncomment when backend ready

// ─── CATEGORY PAGE ───────────────────────────────────────
export const Category = () => {
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        // const data = await menuService.getCategories(search)
        // setCategories(data)
        setCategories([]) // mock empty
      } catch (err) {
        setToast('Failed to load categories')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [search])

  return (
    <div>
      <SectionTitle title="Manage Category" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
        <ActionButton label="Create New Category" onClick={() => navigate('/menu/category/add')} />
      </div>
      <TableHeader columns={['Category Id', 'Category Title', 'Image']} />
      {loading ? <Spinner /> : categories.length === 0 ? <EmptyState message="No Categories Found" /> : null}
      <Toast message={toast} />
    </div>
  )
}

// ─── FOOD ITEMS PAGE ─────────────────────────────────────
export const FoodItems = () => {
  const [search, setSearch] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        // const data = await menuService.getFoodItems(search)
        // setItems(data)
        setItems([]) // mock empty
      } catch (err) {
        setToast('Failed to load food items')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [search])

  return (
    <div>
      <SectionTitle title="Manage Food Items" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
        <ActionButton label="Add New Item" onClick={() => navigate('/menu/food-items/add')} />
      </div>
      {loading ? <Spinner /> : items.length === 0 ? <EmptyState message="No Food Items Found" /> : null}
      <Toast message={toast} />
    </div>
  )
}

// ─── MENU OVERVIEW PAGE ──────────────────────────────────
const Menu = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const activeTab = location.pathname === '/menu/food-items' ? 'Food Items' : 'Categories'

  const handleTabChange = (tab) => {
    navigate(tab === 'Categories' ? '/menu/category' : '/menu/food-items')
  }

  return (
    <div>
      <SectionTitle title="Manage Menu" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <Tabs tabs={['Categories', 'Food Items']} active={activeTab} onChange={handleTabChange} />
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <StatCard icon={MdCategory} label="Total Categories" value={0} color="#D4820A" />
        <StatCard icon={MdFoodBank} label="Total Food Items" value={0} color="#D4820A" />
      </div>
      <TableHeader columns={['Category Id', 'Category Title', 'Image']} />
      <EmptyState message="No Data Found" />
    </div>
  )
}

export default Menu

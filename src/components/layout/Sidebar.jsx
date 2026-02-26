import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  MdDashboard, MdMenuBook, MdQrCode2, MdCalendarMonth,
  MdRestaurant, MdShoppingCart, MdPeople, MdPersonAdd,
  MdPayment, MdArticle, MdPhotoLibrary, MdPerson,
  MdLogout, MdNotifications, MdChevronLeft, MdChevronRight,
  MdCategory, MdFoodBank,
} from 'react-icons/md'

const NAV_ITEMS = [
  { label: 'Dashboard', icon: MdDashboard, path: '/' },
  {
    label: 'Menu', icon: MdMenuBook, path: '/menu',
    children: [
      { label: 'Category', icon: MdCategory, path: '/menu/category' },
      { label: 'Food Items', icon: MdFoodBank, path: '/menu/food-items' },
    ],
  },
  { label: 'Generate QR', icon: MdQrCode2, path: '/generate-qr' },
  { label: 'Bookings', icon: MdCalendarMonth, path: '/bookings' },
  { label: 'Catering', icon: MdRestaurant, path: '/catering' },
  { label: 'Orders', icon: MdShoppingCart, path: '/orders' },
  { label: 'Customers', icon: MdPeople, path: '/customers' },
  { label: 'Sub Users', icon: MdPersonAdd, path: '/sub-users' },
  { label: 'Payment', icon: MdPayment, path: '/payment' },
  { label: 'Blogs', icon: MdArticle, path: '/blogs' },
  { label: 'Gallery', icon: MdPhotoLibrary, path: '/gallery' },
  { label: 'My Profile', icon: MdPerson, path: '/profile' },
  { label: 'Log Out', icon: MdLogout, path: '/logout' },
]

const Sidebar = ({ collapsed, setCollapsed }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [expandedMenu, setExpandedMenu] = useState('/menu')

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const handleNav = (item) => {
    if (item.children) {
      if (!collapsed) setExpandedMenu(expandedMenu === item.path ? null : item.path)
      navigate('/menu/category')
    } else {
      navigate(item.path)
    }
  }

  return (
    <div style={{
      position: 'relative', display: 'flex', flexDirection: 'column',
      height: '100vh', background: '#fff',
      borderRight: '1px solid #eee',
      boxShadow: '2px 0 8px rgba(0,0,0,0.06)',
      width: collapsed ? 70 : 280,
      transition: 'width 0.3s ease',
      flexShrink: 0,
    }}>

      {/* ── Logo ── */}
      <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0', minHeight: 90, display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        {collapsed ? (
          <div style={{ width: 42, height: 42, background: '#D4820A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Cinzel, serif', fontWeight: 700, fontSize: 13 }}>
            SW
          </div>
        ) : (
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', fontWeight: 700, fontSize: 17, color: '#D4820A', lineHeight: 1.2 }}>
              THE SEC
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, background: '#D4820A', color: '#fff', borderRadius: '50%', fontSize: 9, margin: '0 2px', verticalAlign: 'middle' }}>
                O
              </span>
              ND WIFE
            </div>
            <div style={{ fontSize: 11, color: '#999', fontStyle: 'italic', marginTop: 2 }}>
              its not what you think 😊
            </div>
            <div style={{ display: 'inline-block', background: '#D4820A', color: '#fff', fontSize: 7, letterSpacing: '2px', fontWeight: 700, padding: '2px 6px', borderRadius: 3, marginTop: 5 }}>
              AUTHENTIC INDIAN FOOD
            </div>
          </div>
        )}
      </div>

      {/* ── Toggle Button ── */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{ position: 'absolute', right: -12, top: 62, width: 24, height: 24, background: '#fff', border: '1px solid #e0e0e0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}
      >
        {collapsed ? <MdChevronRight size={14} color="#666" /> : <MdChevronLeft size={14} color="#666" />}
      </button>

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path)
          const Icon = item.icon
          const isExpanded = expandedMenu === item.path

          return (
            <div key={item.path}>
              <button
                onClick={() => handleNav(item)}
                title={collapsed ? item.label : ''}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  gap: 12, padding: '10px 12px', borderRadius: 10,
                  marginBottom: 2, border: 'none', cursor: 'pointer',
                  background: active ? '#D4820A' : 'transparent',
                  color: active ? '#fff' : '#000',
                  textAlign: 'left', transition: 'all 0.2s',
                  fontFamily: 'Cinzel, serif', fontSize: 15, fontWeight: 900, 
                  letterSpacing: '0.04em', whiteSpace: 'nowrap', overflow: 'hidden',
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = '#FFF8ED' }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = 'transparent' }}
              >
                <Icon size={25} style={{ flexShrink: 0, color: active ? '#fff' : '#666' }} />
                {!collapsed && <span style={{ textTransform: 'capitalize' }}>{item.label}</span>}
              </button>

              {/* Sub menu */}
              {!collapsed && item.children && (isExpanded || isActive(item.path)) && (
                <div style={{ paddingLeft: 16, marginBottom: 4 }}>
                  {item.children.map((child) => {
                    const childActive = location.pathname === child.path
                    const ChildIcon = child.icon
                    return (
                      <button
                        key={child.path}
                        onClick={() => navigate(child.path)}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center',
                          gap: 10, padding: '8px 12px', borderRadius: 8,
                          marginBottom: 2, border: 'none', cursor: 'pointer',
                          background: childActive ? '#D4820A' : 'transparent',
                          color: childActive ? '#fff' : '#000',
                          textAlign: 'left', fontFamily: 'Cinzel, serif',
                         fontSize: 15, fontWeight: 800,  letterSpacing: '0.04em', transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => { if (!childActive) e.currentTarget.style.background = '#FFF8ED' }}
                        onMouseLeave={(e) => { if (!childActive) e.currentTarget.style.background = 'transparent' }}
                      >
                        <ChildIcon size={18} style={{ flexShrink: 0, color: childActive ? '#fff' : '#888' }} />
                        <span style={{ textTransform: 'capitalize' }}>{child.label}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* ── Notifications ── */}
      <div style={{ padding: 12, borderTop: '1px solid #f0f0f0' }}>
        <button
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: '#10B981', color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'Cinzel, serif', fontSize: 18, fontWeight: 600, overflow: 'hidden', whiteSpace: 'nowrap' }}
          title={collapsed ? 'Notifications' : ''}
        >
          <MdNotifications size={23} style={{ flexShrink: 0 }} />
          {!collapsed && <span>Notifications</span>}
        </button>
      </div>
    </div>
  )
}

export default Sidebar

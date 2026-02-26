import { useState } from 'react'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#F0EBE1' }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main style={{ flex: 1, overflowY: 'auto', padding: 24, background: '#F0EBE1' }}>
        <div style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: 28, minHeight: 'calc(100vh - 48px)' }}>
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout

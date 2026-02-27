import { useState, useEffect } from 'react'
import { MdRestaurant, MdCalendarMonth, MdPeople } from 'react-icons/md'
import { FaUser } from "react-icons/fa6";
import { SectionTitle, StatCard, Spinner } from '../ui'
import { mockDashboard } from '../../services/mockData'
// import { dashboardService } from '../../services'  // Uncomment when backend ready

const StarRating = ({ rating }) => (
  <div style={{ display: 'flex', gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} style={{ color: i <= rating ? '#F5A623' : '#ddd', fontSize: 18 }}>★</span>
    ))}
  </div>
)

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ── When backend is ready, replace mock with: ──
        // const data = await dashboardService.getStats()
        // const fb = await dashboardService.getFeedback()
        // setStats(data)
        // setFeedback(fb)

        // Mock data for now
        setStats(mockDashboard.stats)
        setFeedback(mockDashboard.feedback)
      } catch (err) {
        console.error('Dashboard fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <Spinner />

  return (
    <div>
      <SectionTitle title="Dashboard" />

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
        <StatCard icon={MdRestaurant} label="Total Orders" value={stats?.totalOrders ?? 0} color="#E85D75" />
        <StatCard icon={MdCalendarMonth} label="Total Bookings" value={stats?.totalBookings ?? 0} color="#E85D75" />
        <StatCard icon={MdPeople} label="Total Customers" value={stats?.totalCustomers ?? 0} color="#E85D75" />
      </div>

      {/* Customer Feedback */}
      <SectionTitle title="Customer Feedback" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {feedback.map((fb) => (
          <div key={fb.id} style={{ background: '#FAFAFA', border: '1px solid #eee', borderRadius: 14, padding: '16px 20px', display: 'flex', gap: 16 }}>
            <div style={{ width: 48, height: 48, background: '#E8D5F0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 22 }}>
              <FaUser />
            </div>
            <div>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{fb.name}</div>
              <StarRating rating={fb.rating} />
              <div style={{ fontSize: 13, color: '#666', marginTop: 4, lineHeight: 1.5 }}>{fb.comment}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle title="Customer Insights" />
    </div>
  )
}

export default Dashboard

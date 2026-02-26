import { useState, useEffect } from 'react'
import { SectionTitle, SearchBar, ActionButton, TableHeader, TableRow, Pagination, EmptyState, Spinner, Toast } from '../ui'
import { mockBookings, mockCatering, mockCustomers } from '../../services/mockData'
// import { bookingService, cateringService, orderService, customerService, subUserService, paymentService } from '../../services'

// ─── BOOKINGS ────────────────────────────────────────────
export const Bookings = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await bookingService.getBookings({ search })
        // setData(res)
        setData(mockBookings)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const filtered = data.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) || b.phone.includes(search)
  )

  return (
    <div>
      <SectionTitle title="Bookings" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <TableHeader columns={['Customer Id', 'Customer Name', 'Phone Number', 'Guests', 'Table No.', 'Table Cap.']} />
      {loading ? <Spinner /> : filtered.map((b, i) => (
        <TableRow key={b.id} index={i} cells={[b.id, b.name, b.phone, b.guests, b.table, b.capacity]} />
      ))}
    </div>
  )
}

// ─── CATERING ────────────────────────────────────────────
export const Catering = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await cateringService.getCaterings()
        // setData(res)
        setData(mockCatering)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const truncate = (str, n = 22) => str.length > n ? str.substring(0, n) + '...' : str
  const filtered = data.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <SectionTitle title="Catering" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <TableHeader columns={['Customer Id', 'Customer Name', 'Email Address', 'Phone Number', 'Total Since']} />
      {loading ? <Spinner /> : filtered.map((c, i) => (
        <TableRow key={c.id} index={i} cells={[c.id, c.name, truncate(c.email), c.phone, c.date]} />
      ))}
    </div>
  )
}

// ─── ORDERS ──────────────────────────────────────────────
export const Orders = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await orderService.getOrders({ search, page })
        // setData(res.data)
        setData([])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [search, page])

  return (
    <div>
      <SectionTitle title="Orders" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <TableHeader columns={['Order Id', 'Customer Name', 'Phone Number', 'Order Type', 'Status']} />
      {loading ? <Spinner /> : data.length === 0 ? <EmptyState message="No Orders Found" /> :
        data.map((o, i) => <TableRow key={o.id} index={i} cells={[o.id, o.name, o.phone, o.type, o.status]} />)
      }
      <Pagination currentPage={page} totalPages={1} onPageChange={setPage} />
    </div>
  )
}

// ─── CUSTOMERS ───────────────────────────────────────────
export const Customers = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await customerService.getCustomers()
        // setData(res)
        setData(mockCustomers)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const truncate = (str, n = 24) => str.length > n ? str.substring(0, n) + '...' : str
  const filtered = data.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <SectionTitle title="Customers" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <TableHeader columns={['Customer Id', 'Customer Name', 'Email Address', 'Phone']} />
      {loading ? <Spinner /> : filtered.map((c, i) => (
        <TableRow key={c.id} index={i} cells={[c.id, c.name, truncate(c.email), c.phone]} />
      ))}
    </div>
  )
}

// ─── SUB USERS ───────────────────────────────────────────
export const SubUsers = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await subUserService.getSubUsers()
        // setData(res)
        setData([])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div>
      <SectionTitle title="Sub Users" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
        <ActionButton label="Add New User" onClick={() => {}} />
      </div>
      <TableHeader columns={['Employee Id', 'Employee Name', 'Email Address', 'Category']} />
      {loading ? <Spinner /> : data.length === 0 ? <EmptyState message="No Sub Users Found" /> :
        data.map((u, i) => <TableRow key={u.id} index={i} cells={[u.id, u.name, u.email, u.category]} />)
      }
      <Pagination currentPage={page} totalPages={1} onPageChange={setPage} />
    </div>
  )
}

// ─── PAYMENT ─────────────────────────────────────────────
export const Payment = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetch = async () => {
      try {
        // const res = await paymentService.getPayments()
        // setData(res)
        setData([])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div>
      <SectionTitle title="Payment List" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <TableHeader columns={['Customer Id', 'Customer Name', 'Phone', 'Amount', 'VIA', 'Payment Source']} />
      {loading ? <Spinner /> : data.length === 0 ? <EmptyState message="No Payments Found" /> :
        data.map((p, i) => <TableRow key={p.id} index={i} cells={[p.customerId, p.name, p.phone, p.amount, p.via, p.source]} />)
      }
      <Pagination currentPage={page} totalPages={1} onPageChange={setPage} />
    </div>
  )
}

// ─── GENERATE QR ─────────────────────────────────────────
export const GenerateQR = () => {
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    try {
      // await qrService.generateQR({ restaurantId: 1 })
      console.log('QR Generated')
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <SectionTitle title="Generate QR" />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, gap: 20 }}>
        <div style={{ width: 180, height: 180, border: '4px dashed #D4820A', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: 14, textAlign: 'center' }}>
          QR Code<br />Preview
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{ background: '#D4820A', color: '#fff', padding: '12px 28px', borderRadius: 10, fontFamily: 'Cinzel, serif', fontWeight: 600, fontSize: 13, cursor: 'pointer', border: 'none', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'Generating...' : 'Generate QR Code'}
        </button>
      </div>
    </div>
  )
}

// ─── MY PROFILE ──────────────────────────────────────────
export const MyProfile = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 🔥 Simulate API loading (same pattern as other pages)
    const fetch = async () => {
      try {
        // FUTURE BACKEND:
        // const res = await authService.getProfile()
        // setProfile(res)

        setTimeout(() => {
          setProfile({
            name: 'Admin User',
            email: 'admin@secondwife.com',
          })
        }, 1200)
      } catch (err) {
        console.error(err)
      } finally {
        setTimeout(() => setLoading(false), 1200)
      }
    }

    fetch()
  }, [])

  return (
    <div>
      <SectionTitle title="My Profile" />

      <div style={{ background: '#F5F0E8', borderRadius: 14, padding: 24, minHeight: 260 }}>
        {loading ? (
          <Spinner />
        ) : (
          <>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 20 }}>
              <div style={{
                width: 72,
                height: 72,
                background: '#D4820A',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontFamily: 'Cinzel, serif',
                fontWeight: 700,
                fontSize: 28
              }}>
                {profile?.name?.[0] || 'A'}
              </div>

              <div>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 18, fontWeight: 600 }}>
                  {profile?.name}
                </div>
                <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>
                  {profile?.email}
                </div>
              </div>
            </div>

            <button
              style={{
                background: '#D4820A',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: 10,
                fontFamily: 'Cinzel, serif',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                border: 'none'
              }}
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  )
}
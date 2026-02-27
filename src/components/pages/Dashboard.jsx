import { useState, useEffect } from "react";
import { MdRestaurant, MdCalendarMonth, MdPeople } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { SectionTitle, StatCard, Spinner } from "../ui";
import { mockDashboard } from "../../services/mockData";
import { IoIosCheckmarkCircle } from "react-icons/io";
// import { dashboardService } from '../../services'  // Uncomment when backend ready

const StarRating = ({ rating }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        style={{ color: i <= rating ? "#F5A623" : "#ddd", fontSize: 18 }}
      >
        ★
      </span>
    ))}
  </div>
);

const orders = [
  {
    id: "#10001",
    date: "2025-05-30",
    orderType: "Online",
    paymentMethod: "UPI",
    items: [
      { name: "Burger", qty: 2, price: 11.98 },
      { name: "Fries", qty: 1, price: 2.99 },
    ],
    status: "Confirmed",
  },
  {
    id: "#10002",
    date: "2025-05-30",
    orderType: "Online",
    paymentMethod: "UPI",
    items: [
      { name: "Burger", qty: 2, price: 11.98 },
      { name: "Fries", qty: 1, price: 2.99 },
    ],
    status: "Confirmed",
  },
  {
    id: "#10003",
    date: "2025-05-30",
    orderType: "Online",
    paymentMethod: "UPI",
    items: [
      { name: "Burger", qty: 2, price: 11.98 },
      { name: "Fries", qty: 1, price: 2.99 },
    ],
    status: "Confirmed",
  },
];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ── When backend is ready, replace mock with: ──
        // const data = await dashboardService.getStats()
        // const fb = await dashboardService.getFeedback()
        // setStats(data)
        // setFeedback(fb)

        // Mock data for now
        setStats(mockDashboard.stats);
        setFeedback(mockDashboard.feedback);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <SectionTitle title="Dashboard" />

      {/* Stat Cards */}
      <div
        style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}
      >
        <StatCard
          icon={MdRestaurant}
          label="Total Orders"
          value={stats?.totalOrders ?? 0}
          color="#E85D75"
        />
        <StatCard
          icon={MdCalendarMonth}
          label="Total Bookings"
          value={stats?.totalBookings ?? 0}
          color="#E85D75"
        />
        <StatCard
          icon={MdPeople}
          label="Total Customers"
          value={stats?.totalCustomers ?? 0}
          color="#E85D75"
        />
      </div>

      {/* Customer Feedback */}
      <SectionTitle title="Customer Feedback" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {feedback.map((fb) => (
          <div
            key={fb.id}
            style={{
              background: "#FAFAFA",
              border: "1px solid #eee",
              borderRadius: 14,
              padding: "16px 20px",
              display: "flex",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                background: "#E8D5F0",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 22,
              }}
            >
              <FaUser />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "Cinzel, serif",
                  fontSize: 13,
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                {fb.name}
              </div>
              <StarRating rating={fb.rating} />
              <div
                style={{
                  fontSize: 13,
                  color: "#666",
                  marginTop: 4,
                  lineHeight: 1.5,
                }}
              >
                {fb.comment}
              </div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle title="Recent Orders" />
      <div>

        {/* Orders */}
        <div className="flex flex-col gap-4 ">
          {orders.map((order) => {
            const total = order.items.reduce((sum, i) => sum + i.price, 0);
            return (
              <div
                key={order.id}
                className="border border-gray-200 rounded-2xl p-5 bg-white"
              >
                {/* Order ID */}
                <h3
                  className="font-bold text-base mb-3"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Order ID: {order.id}
                </h3>

                {/* Order Info */}
                <div
                  className="text-sm text-black flex flex-col gap-0.5 mb-3 "
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  <span>Date: {order.date}</span>
                  <span>Order Type: {order.orderType}</span>
                  <span>Payment Method: {order.paymentMethod}</span>
                </div>

                <hr className="border-gray-200 mb-3" />

                {/* Items */}
                <p
                  className="font-bold text-[16px] mb-2"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Items:
                </p>
                <div className="flex flex-col gap-1 mb-3">
                  {order.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between text-sm"
                      style={{ fontFamily: "Cinzel, serif" }}
                    >
                      <span>
                        {item.name} x{item.qty}
                      </span>
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <hr className="border-gray-200 mb-3" />

                {/* Total */}
                <div
                  className="flex justify-between font-bold text-[16px] mb-2"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                {/* Status */}
                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  <IoIosCheckmarkCircle size={20} className="text-green-600"/>
                  <span>Status: {order.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

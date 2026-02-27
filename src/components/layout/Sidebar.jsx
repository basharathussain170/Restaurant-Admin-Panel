import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LuChevronsLeft, LuChevronsRight } from "react-icons/lu";
import logo from "../../image/logo.png";
import { MdInfoOutline } from "react-icons/md";

import {
  MdShoppingCart,
  MdPeople,
  MdPersonAdd,
  MdArticle,
  MdPhotoLibrary,
  MdPerson,
  MdLogout,
  MdNotifications,
} from "react-icons/md";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { IoCopyOutline } from "react-icons/io5";
import { IoPizzaOutline } from "react-icons/io5";
import { IoQrCodeOutline } from "react-icons/io5";
import { IoCalendarOutline } from "react-icons/io5";
import { GiKnifeFork } from "react-icons/gi";
import { IoCashSharp } from "react-icons/io5";
import { CgNotes } from "react-icons/cg";

const NAV_ITEMS = [
  { label: "Dashboard", icon: MdOutlineDashboardCustomize, path: "/" },
  {
    label: "Menu",
    icon: CgNotes,
    path: "/menu",
    children: [
      { label: "Category", icon: IoCopyOutline, path: "/menu/category" },
      { label: "Food Items", icon: IoPizzaOutline, path: "/menu/food-items" },
    ],
  },
  { label: "Generate QR", icon: IoQrCodeOutline, path: "/generate-qr" },
  { label: "Bookings", icon: IoCalendarOutline, path: "/bookings" },
  { label: "Catering", icon: GiKnifeFork, path: "/catering" },
  { label: "Orders", icon: MdShoppingCart, path: "/orders" },
  { label: "Customers", icon: MdPeople, path: "/customers" },
  { label: "Sub Users", icon: MdPersonAdd, path: "/sub-users" },
  { label: "Payment", icon: IoCashSharp, path: "/payment" },
  { label: "Blogs", icon: MdArticle, path: "/blogs" },
  { label: "Gallery", icon: MdPhotoLibrary, path: "/gallery" },
  { label: "My Profile", icon: MdPerson, path: "/profile" },
  { label: "Log Out", icon: MdLogout, path: "/logout" },
];

// ─────────────────────────────────────────────────────────
// Logout Modal Component
// ─────────────────────────────────────────────────────────
const LogoutModal = ({ onCancel, onConfirm }) => (
  <>
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        zIndex: 999,
      }}
    />
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "#fff",
        borderRadius: 20,
        padding: "36px 48px",
        zIndex: 1000,
        minWidth: 340,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <MdInfoOutline size={40} style={{ color: "#E85D75" }} />
      </div>
      <h2
        style={{
          fontFamily: "Cinzel, serif",
          fontSize: 20,
          fontWeight: 600,
          color: "black",
          marginBottom: 12,
          letterSpacing: "0.04em",
        }}
      >
        Log Out
      </h2>
      <p
        style={{
          fontFamily: "Cinzel, serif",
          fontSize: 15,
          fontWeight: 600,
          color: "black",
          marginBottom: 28,
          letterSpacing: "0.03em",
        }}
      >
        Are you sure you want to log out?
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 32 }}>
        <button
          onClick={onCancel}
          style={{
            background: "transparent",
            border: "none",
            fontFamily: "Cinzel, serif",
            fontSize: 15,
            fontWeight: 600,
            color: "black",
            cursor: "pointer",
            letterSpacing: "0.04em",
          }}
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          style={{
            background: "transparent",
            border: "none",
            fontFamily: "Cinzel, serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#D4820A",
            cursor: "pointer",
            letterSpacing: "0.04em",
            padding: "6px 14px",
            borderRadius: "20px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#EDEDED")}
          onMouseLeave={(e) => (e.target.style.background = "transparent")}
        >
          Log Out
        </button>
      </div>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────
// Notification Panel Component
// ─────────────────────────────────────────────────────────
const NotificationPanel = ({ isOpen, onClose, notifications, onMarkRead }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.35)",
          zIndex: 1001,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Slide-in Panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: 420,
          maxWidth: "95vw",
          background: "#fff",
          zIndex: 1002,
          boxShadow: "-6px 0 32px rgba(0,0,0,0.15)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 24px 18px",
            borderBottom: "1px solid #eee",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: "Cinzel, serif",
                fontSize: 18,
                fontWeight: 600,
                color: "#222",
                letterSpacing: "0.04em",
              }}
            >
              Notifications
            </span>
            {unreadCount > 0 && (
              <span
                style={{
                  background: "#D4820A",
                  color: "#fff",
                  borderRadius: 10,
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "2px 8px",
                  fontFamily: "Lato, sans-serif",
                }}
              >
                {unreadCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: "#f5f5f5",
              color: "#555",
              fontSize: 16,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ffebee";
              e.currentTarget.style.color = "#c62828";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f5f5f5";
              e.currentTarget.style.color = "#555";
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {notifications.length === 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 14,
                padding: 40,
              }}
            >
              <MdNotifications size={60} style={{ color: "#ddd" }} />
              <span
                style={{
                  fontFamily: "Cinzel, serif",
                  fontSize: 15,
                  color: "#bbb",
                  letterSpacing: "0.04em",
                }}
              >
                No Notification Found
              </span>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => onMarkRead(n.id)}
                style={{
                  display: "flex",
                  gap: 14,
                  padding: "16px 24px",
                  borderBottom: "1px solid #f5f5f5",
                  cursor: "pointer",
                  background: n.read ? "#fff" : "#fffbf0",
                  borderLeft: n.read ? "3px solid transparent" : "3px solid #D4820A",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = n.read ? "#fff" : "#fffbf0")
                }
              >
                {/* Unread dot */}
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: n.read ? "transparent" : "#D4820A",
                    marginTop: 5,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "Lato, sans-serif",
                      fontSize: 14,
                      color: "#333",
                      lineHeight: 1.5,
                      marginBottom: 4,
                    }}
                  >
                    {n.message}
                  </div>
                  <div
                    style={{
                      fontFamily: "Lato, sans-serif",
                      fontSize: 12,
                      color: "#aaa",
                    }}
                  >
                    {n.time}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────
// Sidebar Component
// ─────────────────────────────────────────────────────────
const Sidebar = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenu, setExpandedMenu] = useState("/menu");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // ── Notification State ──
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    // Replace with your API data. Empty array = "No Notification Found"
    // Example entries:
    // { id: 1, message: "New booking received from Table 4", time: "2 mins ago", read: false },
    // { id: 2, message: "Order #1023 has been placed", time: "10 mins ago", read: false },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleNav = (item) => {
    if (item.path === "/logout") {
      setShowLogoutModal(true);
      return;
    }
    if (item.children) {
      if (!collapsed)
        setExpandedMenu(expandedMenu === item.path ? null : item.path);
      navigate("/menu");
    } else {
      navigate(item.path);
    }
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    // localStorage.removeItem('token')
    navigate("/");
  };

  return (
    <>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          background: "#fff",
          borderRight: "1px solid #eee",
          boxShadow: "2px 0 8px rgba(0,0,0,0.06)",
          width: collapsed ? 70 : 280,
          transition: "width 0.3s ease",
          flexShrink: 0,
        }}
      >
        {/* ── Logo ── */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid #f0f0f0",
            minHeight: 90,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          {collapsed ? (
            <button onClick={() => setCollapsed(!collapsed)}>
              <LuChevronsRight size={25} color="#000" />
            </button>
          ) : (
            <div className="flex justify-around items-center w-full">
              <div>
                <img src={logo} alt="Logo" className="max-h-12 w-auto" />
              </div>
              <button onClick={() => setCollapsed(!collapsed)}>
                <LuChevronsLeft size={25} color="#000" />
              </button>
            </div>
          )}
        </div>

        {/* ── Navigation ── */}
        <nav style={{ flex: 1, overflowY: "auto", padding: 8 }}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;
            const isExpanded = expandedMenu === item.path;

            return (
              <div key={item.path}>
                <button
                  onClick={() => handleNav(item)}
                  title={collapsed ? item.label : ""}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 12px",
                    borderRadius: 10,
                    marginBottom: 4,
                    border: "none",
                    cursor: "pointer",
                    background: active ? "#D4820A" : "transparent",
                    color: active ? "#fff" : "#000",
                    textAlign: "left",
                    transition: "all 0.2s",
                    fontFamily: "Cinzel, serif",
                    fontSize: 15,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) e.currentTarget.style.background = "#FFF8ED";
                  }}
                  onMouseLeave={(e) => {
                    if (!active) e.currentTarget.style.background = "transparent";
                  }}
                >
                  <Icon
                    size={25}
                    style={{ flexShrink: 0, color: active ? "#fff" : "#666" }}
                  />
                  {!collapsed && (
                    <span style={{ textTransform: "capitalize" }}>
                      {item.label}
                    </span>
                  )}
                </button>

                {/* Sub menu */}
                {!collapsed &&
                  item.children &&
                  (isExpanded || isActive(item.path)) && (
                    <div style={{ paddingLeft: 16, marginBottom: 4 }}>
                      {item.children.map((child) => {
                        const childActive = location.pathname === child.path;
                        const ChildIcon = child.icon;
                        return (
                          <button
                            key={child.path}
                            onClick={() => navigate(child.path)}
                            style={{
                              width: "100%",
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              padding: "8px 12px",
                              borderRadius: 8,
                              marginBottom: 4,
                              border: "none",
                              cursor: "pointer",
                              background: childActive ? "#D4820A" : "transparent",
                              color: childActive ? "#fff" : "#222",
                              textAlign: "left",
                              fontFamily: "Cinzel, serif",
                              fontSize: 15,
                              fontWeight: 600,
                              letterSpacing: "0.04em",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              if (!childActive)
                                e.currentTarget.style.background = "#FFF8ED";
                            }}
                            onMouseLeave={(e) => {
                              if (!childActive)
                                e.currentTarget.style.background = "transparent";
                            }}
                          >
                            <ChildIcon
                              size={18}
                              style={{
                                flexShrink: 0,
                                color: childActive ? "#fff" : "#888",
                              }}
                            />
                            <span style={{ textTransform: "capitalize" }}>
                              {child.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          })}
        </nav>

        {/* ── Notifications Button ── */}
        <div style={{ padding: 12, borderTop: "1px solid #f0f0f0" }}>
          <button
            onClick={() => setNotifOpen(true)}
            title={collapsed ? "Notifications" : ""}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              background: "#10B981",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              fontFamily: "Cinzel, serif",
              fontSize: 18,
              fontWeight: 600,
              overflow: "hidden",
              whiteSpace: "nowrap",
              position: "relative",
            }}
          >
            <div style={{ position: "relative", flexShrink: 0 }}>
              <MdNotifications size={23} />
              {/* Unread badge on icon */}
              {unreadCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -5,
                    right: -5,
                    background: "#E85D75",
                    color: "#fff",
                    borderRadius: "50%",
                    fontSize: 10,
                    fontWeight: 700,
                    width: 16,
                    height: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Lato, sans-serif",
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            {!collapsed && <span>Notifications</span>}
          </button>
        </div>
      </div>

      {/* ── Notification Panel ── */}
      <NotificationPanel
        isOpen={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
        onMarkRead={handleMarkRead}
      />

      {/* ── Logout Modal ── */}
      {showLogoutModal && (
        <LogoutModal
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={handleLogoutConfirm}
        />
      )}
    </>
  );
};

export default Sidebar;

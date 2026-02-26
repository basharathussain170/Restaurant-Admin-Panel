import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LuChevronsLeft, LuChevronsRight } from "react-icons/lu";
import logo from "../../image/logo.png";
import { MdInfoOutline } from "react-icons/md"; // ← NEW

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
    {/* Backdrop - click karne pe modal close */}
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        zIndex: 999,
      }}
    />

    {/* Modal Box */}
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
      {/* Info Icon */}
      <div style={{ marginBottom: 12 }}>
        <MdInfoOutline size={40} style={{ color: "#E85D75" }} />
      </div>

      {/* Title */}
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

      {/* Message */}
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

      {/* Buttons */}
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
// Sidebar Component
// ─────────────────────────────────────────────────────────
const Sidebar = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenu, setExpandedMenu] = useState("/menu");
  const [showLogoutModal, setShowLogoutModal] = useState(false); // ← NEW

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleNav = (item) => {
    // ── Logout click pe modal dikhao ──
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

  // ── Logout confirm ──
  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    // Backend ready hone pe ye uncomment karo:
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
            <div>
              <button onClick={() => setCollapsed(!collapsed)}>
                <LuChevronsRight size={25} color="#000" />
              </button>
            </div>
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
                    marginBottom: 2,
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
                    if (!active)
                      e.currentTarget.style.background = "transparent";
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
                              marginBottom: 2,
                              border: "none",
                              cursor: "pointer",
                              background: childActive
                                ? "#D4820A"
                                : "transparent",
                              color: childActive ? "#fff" : "#000",
                              textAlign: "left",
                              fontFamily: "Cinzel, serif",
                              fontSize: 15,
                              fontWeight: 800,
                              letterSpacing: "0.04em",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              if (!childActive)
                                e.currentTarget.style.background = "#FFF8ED";
                            }}
                            onMouseLeave={(e) => {
                              if (!childActive)
                                e.currentTarget.style.background =
                                  "transparent";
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

        {/* ── Notifications ── */}
        <div style={{ padding: 12, borderTop: "1px solid #f0f0f0" }}>
          <button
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
            }}
            title={collapsed ? "Notifications" : ""}
          >
            <MdNotifications size={23} style={{ flexShrink: 0 }} />
            {!collapsed && <span>Notifications</span>}
          </button>
        </div>
      </div>

      {/* ── Logout Modal render ── */}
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

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LuChevronsLeft, LuChevronsRight } from "react-icons/lu";
import logo from "../../image/logo.png";

import {
  MdDashboard,
  MdMenuBook,
  MdQrCode2,
  MdCalendarMonth,
  MdRestaurant,
  MdShoppingCart,
  MdPeople,
  MdPersonAdd,
  MdPayment,
  MdArticle,
  MdPhotoLibrary,
  MdPerson,
  MdLogout,
  MdNotifications,
  MdChevronLeft,
  MdChevronRight,
  MdCategory,
  MdFoodBank,
} from "react-icons/md";

const NAV_ITEMS = [
  { label: "Dashboard", icon: MdDashboard, path: "/" },
  {
    label: "Menu",
    icon: MdMenuBook,
    path: "/menu",
    children: [
      { label: "Category", icon: MdCategory, path: "/menu/category" },
      { label: "Food Items", icon: MdFoodBank, path: "/menu/food-items" },
    ],
  },
  { label: "Generate QR", icon: MdQrCode2, path: "/generate-qr" },
  { label: "Bookings", icon: MdCalendarMonth, path: "/bookings" },
  { label: "Catering", icon: MdRestaurant, path: "/catering" },
  { label: "Orders", icon: MdShoppingCart, path: "/orders" },
  { label: "Customers", icon: MdPeople, path: "/customers" },
  { label: "Sub Users", icon: MdPersonAdd, path: "/sub-users" },
  { label: "Payment", icon: MdPayment, path: "/payment" },
  { label: "Blogs", icon: MdArticle, path: "/blogs" },
  { label: "Gallery", icon: MdPhotoLibrary, path: "/gallery" },
  { label: "My Profile", icon: MdPerson, path: "/profile" },
  { label: "Log Out", icon: MdLogout, path: "/logout" },
];

const Sidebar = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenu, setExpandedMenu] = useState("/menu");

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleNav = (item) => {
    if (item.children) {
      if (!collapsed)
        setExpandedMenu(expandedMenu === item.path ? null : item.path);
      navigate("/menu/category");
    } else {
      navigate(item.path);
    }
  };

  return (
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
          <div className="flex justify-around items-center w-full ">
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
                            marginBottom: 2,
                            border: "none",
                            cursor: "pointer",
                            background: childActive ? "#D4820A" : "transparent",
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
  );
};

export default Sidebar;

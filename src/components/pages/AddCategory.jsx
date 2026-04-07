import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdArrowBack, MdPhotoCamera } from "react-icons/md";

const AddCategory = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [categoryName, setCategoryName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Category Name:", categoryName, "Uploaded file:", file);
    // 👉 here you will call API later
    navigate("/menu/category");
  };

  return (
    <div style={{ padding: "30px 40px" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          borderBottom: "2px solid #D4820A",
          paddingBottom: 15,
          marginBottom: 40,
          fontFamily: "Cinzel, serif",
        }}
      >
        <MdArrowBack
          size={26}
          style={{ cursor: "pointer", color: "#111" }}
          onClick={() => navigate(-1)}
        />
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111", letterSpacing: "0.03em" }}>
          CREATE NEW CATEGORY
        </h2>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: "0 auto" }}>
        
        {/* Category Name Input */}
        <div style={{ marginBottom: 30 }}>
          <label 
            style={{ 
              display: "block", 
              fontFamily: "Cinzel, serif", 
              fontSize: 16, 
              fontWeight: 600, 
              marginBottom: 10,
              color: "#333" 
            }}>
            CATEGORY NAME
          </label>
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Enter category name"
            required
            style={{
              width: "100%",
              padding: "16px 20px",
              borderRadius: 12,
              border: "1px solid #ddd",
              background: "#F9F9F9",
              fontFamily: "Lato, sans-serif",
              fontSize: 15,
              outline: "none",
              boxSizing: "border-box"
            }}
          />
        </div>

        {/* Upload Box */}
        <div style={{ marginBottom: 40 }}>
          <label 
            style={{ 
              display: "block", 
              fontFamily: "Cinzel, serif", 
              fontSize: 16, 
              fontWeight: 600, 
              marginBottom: 10,
              color: "#333" 
            }}>
            CATEGORY IMAGE
          </label>
          <label
            style={{
              width: "100%",
              height: 200,
              border: "2px dashed #D4820A",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexDirection: "column",
              gap: 10,
              background: "#FFFBF5",
              transition: "all 0.2s"
            }}
          >
            <MdPhotoCamera size={36} color="#D4820A" />
            <span
              style={{
                color: "#D4820A",
                fontFamily: "Cinzel, serif",
                fontSize: 18,
                fontWeight: 600
              }}
            >
              UPLOAD IMAGE
            </span>
            {file && (
              <span style={{ fontFamily: "Lato, sans-serif", color: "#666", fontSize: 13 }}>
                {file.name}
              </span>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </label>
        </div>

        {/* ADD BUTTON */}
        <button
          type="submit"
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #D4820A, #E49A2D)",
            border: "none",
            padding: "16px 0",
            borderRadius: 14,
            color: "#fff",
            fontSize: 18,
            fontFamily: "Cinzel, serif",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.05em",
            boxShadow: "0 4px 15px rgba(212, 130, 10, 0.3)",
            transition: "transform 0.1s"
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.98)"}
          onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          SAVE CATEGORY
        </button>
      </form>
    </div>
  );
};

export default AddCategory;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdArrowBack, MdPhotoCamera } from "react-icons/md";

const AddGallery = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    console.log("Uploaded file:", file);
    // 👉 here you will call API later
    navigate("/gallery");
  };

  return (
    <div style={{ padding: 30 }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          borderBottom: "2px solid #D4820A",
          paddingBottom: 12,
          marginBottom: 40,
          fontFamily: "Cinzel, serif",
        }}
      >
        <MdArrowBack
          size={24}
          style={{ cursor: "pointer" }}
          onClick={() => navigate(-1)}
        />
        <h2 style={{ fontSize: 20, fontWeight:800, }}>
          ADD GALLERY IMAGE/VIDEO
        </h2>
      </div>

      {/* CONTENT */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 60,
        }}
      >
        {/* LEFT TEXT */}
        <div style={{ fontFamily: "Cinzel, serif" }}>
          <h3 style={{ fontSize: 17,fontWeight:600 }}>GALLERY IMAGE/VIDEO</h3>
          <p style={{ marginTop: 6,fontSize: 12,fontWeight:900 }}>Select image/video</p>
        </div>

        {/* UPLOAD BOX */}
        <label
          style={{
            width: 380,
            height: 180,
            border: "2px dashed #ccc",
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <MdPhotoCamera size={28} color="#D4820A" />
          <span
            style={{
              color: "#D4820A",
              fontFamily: "Cinzel, serif",
              fontSize: 18,
              fontWeight:600
            }}
          >
            UPLOAD IMAGE/VIDEO
          </span>

          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>
      </div>

      {/* ADD BUTTON */}
      <div style={{ marginTop: 60 }}>
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            background: "#D4820A",
            border: "none",
            padding: "16px 0",
            borderRadius: 14,
            color: "#fff",
            fontSize: 20,
            fontFamily: "Cinzel, serif",
            cursor: "pointer",
          }}
        >
          ADD
        </button>
      </div>
    </div>
  );
};

export default AddGallery;
import { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { MdArrowBack, MdAddAPhoto } from "react-icons/md";
import ReactQuill from "react-quill";
import Quill from "quill";
import "react-quill/dist/quill.snow.css";

/* ───────── REGISTER ICONS ONLY ONCE ───────── */

let iconsLoaded = false;

if (!iconsLoaded) {
  const icons = Quill.import("ui/icons");

  icons.undo = `
  <svg viewBox="0 0 18 18">
    <polyline class="ql-stroke" points="6 4 2 8 6 12"></polyline>
    <path class="ql-stroke" d="M3 8h7a4 4 0 110 8"></path>
  </svg>`;

  icons.redo = `
  <svg viewBox="0 0 18 18">
    <polyline class="ql-stroke" points="12 4 16 8 12 12"></polyline>
    <path class="ql-stroke" d="M15 8H8a4 4 0 100 8"></path>
  </svg>`;

  icons.search = `
  <svg viewBox="0 0 18 18">
    <circle class="ql-stroke" cx="7" cy="7" r="5"></circle>
    <line class="ql-stroke" x1="11" y1="11" x2="16" y2="16"></line>
  </svg>`;

  iconsLoaded = true;
}

/* ───────────────────────────────────────── */

const AddBlog = () => {
  const navigate = useNavigate();
  const quillRef = useRef(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [desc, setDesc] = useState("");
  const [content, setContent] = useState("");

  /* IMAGE SELECT */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  /* UNDO / REDO */
  const undoChange = () => {
    quillRef.current?.getEditor().history.undo();
  };

  const redoChange = () => {
    quillRef.current?.getEditor().history.redo();
  };

  /* ⭐ STABLE MODULES (VERY IMPORTANT) */
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          ["undo", "redo"],
          [{ font: [] }, { size: [] }],
          ["bold", "italic", "underline"],
          [{ align: [] }],
          ["code-block"],
          [{ script: "sub" }, { script: "super" }],
          [{ color: [] }, { background: [] }],
          ["clean"],
          [{ header: [1, 2, 3, false] }],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["search"],
        ],
        handlers: {
          undo: undoChange,
          redo: redoChange,
          search: () => {
            const editor = quillRef.current?.getEditor();
            editor?.focus(); // SAFE search handler
          },
        },
      },
      history: {
        delay: 500,
        maxStack: 100,
        userOnly: true,
      },
    }),
    []
  );

  const formats = useMemo(
    () => [
      "font",
      "size",
      "bold",
      "italic",
      "underline",
      "align",
      "code-block",
      "script",
      "color",
      "background",
      "header",
      "list",
      "bullet",
      "link",
      "clean",
    ],
    []
  );

  /* SUBMIT */
  const handleSubmit = () => {
    const payload = { image, name, tag, desc, content };
    console.log("BLOG DATA :", payload);
    navigate("/blogs");
  };

  return (
    <div>
      {/* HEADER */}
      <div style={headerStyle}>
        <MdArrowBack size={22} style={{ cursor: "pointer" }} onClick={() => navigate(-1)} />
        ADD BLOG
      </div>

      <div style={wrapperStyle}>
        {/* IMAGE */}
        <div style={imageRow}>
          <div>
            <div style={labelTitle}>Upload Image</div>
            <div style={{ fontSize: 13, color: "#666" }}>Select blog image</div>
          </div>

          <label style={uploadBox}>
            {preview ? (
              <img src={preview} alt="" style={previewImg} />
            ) : (
              <>
                <MdAddAPhoto size={28} />
                Upload Image
              </>
            )}
            <input type="file" hidden onChange={handleImage} />
          </label>
        </div>

        {/* INPUTS */}
        <div style={gridStyle}>
          <label style={labelTitle}>Blog Name</label>
          <input placeholder="Enter Blog Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />

          <label style={labelTitle}>Blog Tag</label>
          <input placeholder="Enter Blog Tag" value={tag} onChange={(e) => setTag(e.target.value)} style={inputStyle} />

          <label style={labelTitle}>Blog Description</label>
          <textarea placeholder="Enter Blog Description" value={desc} onChange={(e) => setDesc(e.target.value)} style={{ ...inputStyle, height: 90 }} />
        </div>

        {/* EDITOR */}
        <div style={{ marginTop: 30, borderTop: "1px solid #ddd", paddingTop: 24 }}>
          <div style={labelTitle}>Blog</div>

          <ReactQuill
            ref={quillRef}
            theme="snow"
            value={content}
            onChange={setContent}
            modules={modules}
            formats={formats}
            placeholder="Write something here..."
            style={{ background: "#fff", borderRadius: 12, minHeight: 420 }}
          />
        </div>

        {/* SUBMIT */}
        <div style={{ textAlign: "center", marginTop: 30 }}>
          <button onClick={handleSubmit} style={submitBtn}>
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
};

/* STYLES */

const headerStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 16,
  fontFamily: "Cinzel, serif",
  fontSize: 18,
};

const wrapperStyle = {
  background: "#F5F0E8",
  borderRadius: 16,
  padding: 24,
};

const imageRow = {
  display: "flex",
  gap: 60,
  marginBottom: 30,
  alignItems: "center",
};

const uploadBox = {
  width: 300,
  height: 160,
  border: "2px dashed #ccc",
  borderRadius: 14,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  flexDirection: "column",
  color: "#D4820A",
  fontFamily: "Cinzel, serif",
};

const previewImg = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: 12,
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "220px 1fr",
  gap: 18,
};

const labelTitle = {
  fontFamily: "Cinzel, serif",
  fontSize: 16,
};

const inputStyle = {
  width: "100%",
  background: "#eee",
  border: "none",
  borderRadius: 12,
  padding: "12px 14px",
  outline: "none",
};

const submitBtn = {
  background: "#D4820A",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  padding: "10px 28px",
  fontFamily: "Cinzel, serif",
  cursor: "pointer",
};

export default AddBlog;
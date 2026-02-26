import { useState, useEffect } from "react";
import { SectionTitle, SearchBar, ActionButton, Spinner } from "../ui";
import { mockBlogs } from "../../services/mockData";
import { useNavigate } from "react-router-dom";
// import { blogService } from '../../services'

const Blogs = () => {
  const [search, setSearch] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        // const data = await blogService.getBlogs(search)
        // setBlogs(data)
        setBlogs(mockBlogs);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [search]);

  const filtered = blogs.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <SectionTitle title="Manage Blogs" />
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <SearchBar value={search} onChange={setSearch} />
        <ActionButton
          label="Add New Blog"
          onClick={() => navigate("/blogs/add")}
        />
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((blog) => (
            <div
              key={blog.id}
              style={{
                background: "#FAFAFA",
                border: "1px solid #eee",
                borderRadius: 14,
                padding: 16,
                display: "flex",
                gap: 16,
                position: "relative",
              }}
            >
              <img
                src={blog.image}
                alt={blog.title}
                style={{
                  width: 170,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 10,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: "Cinzel, serif",
                    fontSize: 14,
                    color: "#D4820A",
                    fontWeight: 600,
                    marginBottom: 8,
                    letterSpacing: "0.02em",
                  }}
                >
                  {blog.title}
                </div>
                <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>
                  {blog.excerpt}
                </div>
              </div>
              <button
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  background: "none",
                  border: "none",
                  fontSize: 20,
                  color: "#bbb",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ···
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blogs;

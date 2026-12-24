import { useState } from "react";


const defaultImages = [
  { id: 1, title: "Mountain View", url: "https://picsum.photos/seed/mountain/600/400" },
  { id: 2, title: "City Lights", url: "https://picsum.photos/seed/city/600/400" },
  { id: 3, title: "Forest Path", url: "https://picsum.photos/seed/forest/600/400" },
  { id: 4, title: "Ocean Waves", url: "https://picsum.photos/seed/ocean/600/400" },
  { id: 5, title: "Desert Road", url: "https://picsum.photos/seed/desert/600/400" },
  { id: 6, title: "Village Morning", url: "https://picsum.photos/seed/village/600/400" }
];

function App() {
  const [images, setImages] = useState(defaultImages);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  function addImage(e) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) {
      setError("Please enter both a title and an image URL.");
      return;
    }
    setImages([{ id: Date.now(), title: title.trim(), url: url.trim() }, ...images]);
    setTitle(""); setUrl(""); setError("");
  }

  function deleteImage(id) {
    setImages(images.filter((img) => img.id !== id));
  }

  const shown = images.filter((img) =>
    img.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="wrap">
      <h1>Dynamic Image Gallery</h1>
      <p className="sub">Add your own images, search by title, or delete images you do not want.</p>

      <form className="form" onSubmit={addImage}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Image title" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Image URL (https://...)" />
        <button type="submit">Add Image</button>
        {error && <p className="error">{error}</p>}
      </form>

      <input className="search" value={search} onChange={(e) => setSearch(e.target.value)}
             placeholder="Search images by title..." />

      {shown.length === 0
        ? <p className="empty">No images found. Try another search or add a new image.</p>
        : <div className="grid">
            {shown.map((img) => (
              <div className="card" key={img.id}>
                <img src={img.url} alt={img.title} />
                <div className="body">
                  <strong>{img.title}</strong>
                  <button className="del" onClick={() => deleteImage(img.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>}
    </div>
  );
}

export default App;

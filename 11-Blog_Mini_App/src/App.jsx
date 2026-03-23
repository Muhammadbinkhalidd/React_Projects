import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

// --- STATIC BLOG DATA ---
const posts = [
  { id: 1, title: "Getting Started with React", content: "React is a powerful library for building UI...", author: "Admin" },
  { id: 2, title: "Why Vite is Fast", content: "Vite uses native ES modules to provide lightning fast HMR...", author: "Tech Guru" },
  { id: 3, title: "Mastering Tailwind CSS", content: "Tailwind allows you to style apps without leaving your HTML...", author: "Designer" },
];

// --- COMPONENTS ---

// 1. Blog List Page (Home)
const BlogList = () => (
  <div style={{ padding: '20px' }}>
    <h1>Latest Blog Posts</h1>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px' }}>
          <h3>{post.title}</h3>
          <p>{post.content.substring(0, 50)}...</p>
          <Link to={`/post/${post.id}`} style={{ color: 'blue' }}>Read More →</Link>
        </div>
      ))}
    </div>
  </div>
);

// 2. Single Post Detail Page
const PostDetail = () => {
  const { id } = useParams(); // Grabs "id" from the URL path /post/:id
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) return <div style={{ padding: '20px' }}>Post not found!</div>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">← Back to Home</Link>
      <hr style={{ margin: '20px 0' }} />
      <h1>{post.title}</h1>
      <p style={{ fontStyle: 'italic', color: '#666' }}>By {post.author}</p>
      <p style={{ fontSize: '18px', lineHeight: '1.6' }}>{post.content}</p>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BlogList />} />
        {/* The :id is a dynamic parameter */}
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </Router>
  );
}
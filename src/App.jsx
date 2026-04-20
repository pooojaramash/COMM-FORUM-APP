import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [page, setPage] = useState({ name: "home" });
  const [posts, setPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});

  const [doubts, setDoubts] = useState([]);
  const [doubtText, setDoubtText] = useState("");
  const [replyText, setReplyText] = useState("");

  const [profilePic, setProfilePic] = useState(null);
  const [bio, setBio] = useState("");

  const DEFAULT_USERNAME = "pooja";
  const DEFAULT_PASSWORD = "12345";

  // Load posts from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts"));
    if (saved) setPosts(saved);
  }, []);

  // Save posts to localStorage
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  // LOGIN
  const login = () => {
    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) {
      const newUser = { username: DEFAULT_USERNAME, password: DEFAULT_PASSWORD };
      localStorage.setItem("userData", JSON.stringify(newUser));
      setUser(DEFAULT_USERNAME);
      alert(`Default account created ✅\nUsername: ${DEFAULT_USERNAME}\nPassword: ${DEFAULT_PASSWORD}`);
    } else {
      if (
        (storedUser &&
          username === storedUser.username &&
          password === storedUser.password) ||
        (username === DEFAULT_USERNAME && password === DEFAULT_PASSWORD)
      ) {
        setUser(username);
      } else {
        alert("Wrong login ❌");
      }
    }

    setUsername("");
    setPassword("");
  };

  const logout = () => setUser(null);

  // POSTS
  const addPost = () => {
    if (!title || !content) return;
    const newPost = {
      id: Date.now(),
      title,
      content,
      likes: 0,
      author: user,
    };
    setPosts([newPost, ...posts]);
    setTitle("");
    setContent("");
    setPage({ name: "home" });
  };

  const likePost = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const savePost = (post) => {
    if (!savedPosts.find(p => p.id === post.id)) {
      setSavedPosts([post, ...savedPosts]);
    }
  };

  // COMMENTS
  const addComment = (postId) => {
    if (!commentText[postId]) return;

    setComments({
      ...comments,
      [postId]: [...(comments[postId] || []), commentText[postId]]
    });

    setCommentText({ ...commentText, [postId]: "" });
  };

  // PROFILE PIC
  const handleProfilePic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // SEARCH
  const filteredPosts = posts.filter(
    p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase())
  );

  // LOGIN PAGE
  if (!user) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>✨ Welcome</h2>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login}>🚀 Login / Register</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* NAVBAR */}
      <div className="navbar">
        <h2>🔥 My Forum</h2>
        <div>
          <button onClick={() => setPage({ name: "home" })}>🌍 Feed</button>
          <button onClick={() => setPage({ name: "create" })}>➕ Create</button>
          <button onClick={() => setPage({ name: "saved" })}>📌 Saved</button>
          <button onClick={() => setPage({ name: "doubt" })}>📚 Doubt Room</button>
          <button onClick={() => setPage({ name: "profile" })}>👤 Profile</button>
          <button onClick={logout}>🚪 Logout</button>
        </div>
      </div>

      {/* FEED */}
      {page.name === "home" && (
        <div className="home">
          <input
            className="search"
            placeholder="🔍 Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredPosts.length === 0 && <p className="empty">No posts 😢</p>}

          {filteredPosts.map((post) => (
            <div className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <p><i>Posted by: {post.author}</i></p>

              <div className="actions">
                <button onClick={() => likePost(post.id)}>❤️ {post.likes}</button>
                <button onClick={() => savePost(post)}>💾 Save</button>
                {post.author === user && (
                  <button onClick={() => deletePost(post.id)}>🗑</button>
                )}
              </div>

              <div className="comments">
                <input
                  placeholder="Add comment..."
                  value={commentText[post.id] || ""}
                  onChange={(e) =>
                    setCommentText({
                      ...commentText,
                      [post.id]: e.target.value,
                    })
                  }
                />
                <button onClick={() => addComment(post.id)}>💬</button>

                {(comments[post.id] || []).map((c, i) => (
                  <p key={i} className="comment">{c}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SAVED */}
      {page.name === "saved" && (
        <div className="home">
          {savedPosts.length === 0 && <p className="empty">No saved 😢</p>}
          {savedPosts.map((post) => (
            <div className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <p><i>Posted by: {post.author}</i></p>
            </div>
          ))}
        </div>
      )}

      {/* CREATE */}
      {page.name === "create" && (
        <div className="form">
          <h2>✍️ Create Post</h2>
          <input
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={addPost}>🚀 Post</button>
        </div>
      )}

      {/* DOUBT ROOM */}
      {page.name === "doubt" && (
        <div className="form">
          <h2>📚 Doubt Room</h2>
          <textarea
            placeholder="Ask your doubt..."
            value={doubtText}
            onChange={(e) => setDoubtText(e.target.value)}
          />
          <button
            onClick={() => {
              if (!doubtText) return;
              const newDoubt = {
                id: Date.now(),
                text: doubtText,
                replies: [],
              };
              setDoubts([newDoubt, ...doubts]);
              setDoubtText("");
            }}
          >
            🚀 Post Doubt
          </button>

          <div className="home">
            {doubts.map((d) => (
              <div
                className="card"
                key={d.id}
                onClick={() => setPage({ name: "doubtThread", id: d.id })}
              >
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DOUBT THREAD */}
      {page.name === "doubtThread" && (
        <div className="form">
          <button onClick={() => setPage({ name: "doubt" })}>⬅ Back</button>
          <h2>📚 Doubt Thread</h2>

          <p>{doubts.find(d => d.id === page.id)?.text}</p>

          <input
            placeholder="Reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button
            onClick={() => {
              if (!replyText) return;

              const updated = doubts.map(d =>
                d.id === page.id
                  ? { ...d, replies: [...(d.replies || []), replyText] }
                  : d
              );

              setDoubts(updated);
              setReplyText("");
            }}
          >
            💬 Reply
          </button>

          <div className="replies">
            {(doubts.find(d => d.id === page.id)?.replies || []).map((r, i) => (
              <p key={i} className="comment">{r}</p>
            ))}
          </div>
        </div>
      )}

      {/* PROFILE */}
      {page.name === "profile" && (
        <div className="form">
          <h2>👤 {user}'s Profile</h2>

          <div style={{ textAlign: "center", marginBottom: "15px" }}>
            <img
              src={profilePic || "https://via.placeholder.com/120"}
              alt="Profile"
              style={{
                borderRadius: "50%",
                width: "120px",
                height: "120px",
              }}
            />
          </div>

          <input type="file" onChange={handleProfilePic} />

          <textarea
            placeholder="Write something about yourself..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <p>
            <strong>Posts:</strong>{" "}
            {posts.filter(p => p.author === user).length}
          </p>

          <button onClick={() => setPage({ name: "myPosts" })}>
            📝 My Posts
          </button>
        </div>
      )}

      {/* MY POSTS */}
      {page.name === "myPosts" && (
        <div className="home">
          <h2>📝 My Posts</h2>
          <button onClick={() => setPage({ name: "profile" })}>
            ⬅ Back
          </button>

          {posts.filter(p => p.author === user).length === 0 && (
            <p className="empty">No posts yet 😢</p>
          )}

          {posts
            .filter(p => p.author === user)
            .map((post) => (
              <div className="card" key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>

                <div className="actions">
                  <button onClick={() => likePost(post.id)}>
                    ❤️ {post.likes}
                  </button>
                  <button onClick={() => deletePost(post.id)}>
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default App;
import Post from './Post'
import './Feed.css'

function Feed({ posts, loading }) {
  return (
    <main className="feed">
      <header className="feed-header">
        <h1>Home</h1>
        <div className="feed-tabs">
          <button className="feed-tab active">For you</button>
          <button className="feed-tab">Following</button>
        </div>
      </header>
      
      <div className="feed-content">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading feeds...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty">
            <p>No posts to display</p>
          </div>
        ) : (
          posts.map((post, index) => (
            <Post key={`${post.link}-${index}`} post={post} />
          ))
        )}
      </div>
    </main>
  )
}

export default Feed

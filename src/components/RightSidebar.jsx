import './RightSidebar.css'

function RightSidebar({ feeds, posts }) {
  const trendingTopics = [
    { category: 'Technology', topic: 'RSS Feeds', posts: posts.length },
    { category: 'Tech', topic: 'Programming', posts: Math.floor(posts.length * 0.7) },
    { category: 'Development', topic: 'Open Source', posts: Math.floor(posts.length * 0.5) },
  ]

  const suggestedFeeds = feeds.slice(0, 3)

  return (
    <aside className="right-sidebar">
      <div className="search-box">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"/>
        </svg>
        <input type="text" placeholder="Search" />
      </div>

      <div className="widget">
        <h2>What's happening</h2>
        {trendingTopics.map((item, index) => (
          <div key={index} className="trending-item">
            <span className="trending-category">{item.category}</span>
            <span className="trending-topic">{item.topic}</span>
            <span className="trending-posts">{item.posts} posts</span>
          </div>
        ))}
      </div>

      <div className="widget">
        <h2>Who to follow</h2>
        {suggestedFeeds.map(feed => (
          <div key={feed.name} className="follow-item">
            <div className="follow-avatar">
              {feed.name.charAt(0).toUpperCase()}
            </div>
            <div className="follow-info">
              <span className="follow-name">{feed.name}</span>
              <span className="follow-handle">@{feed.name.replace(/\./g, '_')}</span>
            </div>
            <button className="follow-btn">Follow</button>
          </div>
        ))}
      </div>

      <footer className="sidebar-footer">
        <a href="#">Terms of Service</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Cookie Policy</a>
        <span>© 2026 RSS Reader</span>
      </footer>
    </aside>
  )
}

export default RightSidebar

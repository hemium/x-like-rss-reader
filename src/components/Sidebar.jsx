import './Sidebar.css'

function Sidebar({ feeds, selectedFeed, onSelectFeed, onImportOPML }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      </div>
      
      <nav className="sidebar-nav">
        <button 
          className={`nav-item ${selectedFeed === 'all' ? 'active' : ''}`}
          onClick={() => onSelectFeed('all')}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
            <path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h6.638c.511 0 .929-.41.929-.913v-7.075h3.008v7.075c0 .502.418.913.929.913h6.638c.511 0 .929-.41.929-.913V7.904c0-.301-.158-.584-.409-.758zM20 20l-4.5.01v-7.097c0-.502-.418-.913-.929-.913H9.43c-.511 0-.929.41-.929.913L8.5 20H4V8.773l8-5.275 8 5.275V20z"/>
          </svg>
          <span>Home</span>
        </button>
        
        <button 
          className="nav-item"
          onClick={onImportOPML}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
            <path d="M3 12v9.5c0 .28.22.5.5.5H8v-8h8v8h4.5c.28 0 .5-.22.5-.5V12l-9-7-9 7zm16.5 0v8H16v-6c0-.55-.45-1-1-1H9c-.55 0-1 .45-1 1v6H4.5v-8l7.5-5.84L19.5 12zM12 2L1 10l1.5 1.14L12 4.28l9.5 6.86L23 10 12 2z"/>
          </svg>
          <span>Import OPML</span>
        </button>

        <div className="nav-section-title">Feeds ({feeds.length})</div>
        
        {feeds.map(feed => (
          <button 
            key={feed.name}
            className={`nav-item feed-item ${selectedFeed === feed.name ? 'active' : ''}`}
            onClick={() => onSelectFeed(feed.name)}
          >
            <div className="feed-avatar">
              {feed.name.charAt(0).toUpperCase()}
            </div>
            <span>{feed.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar

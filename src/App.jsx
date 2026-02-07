import { useState, useEffect, useRef } from 'react'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import RightSidebar from './components/RightSidebar'
import './App.css'

const CORS_PROXY = 'https://api.allorigins.win/raw?url='
const STORAGE_KEY = 'rss-reader-feeds'

const DEFAULT_FEEDS = [
  { name: 'simonwillison.net', url: 'https://simonwillison.net/atom/everything/' },
  { name: 'paulgraham.com', url: 'http://www.aaronsw.com/2002/feeds/pgessays.rss' },
  { name: 'overreacted.io', url: 'https://overreacted.io/rss.xml' },
]

function parseOPML(xmlText) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xmlText, 'text/xml')
  const feeds = []
  
  const outlines = doc.querySelectorAll('outline[xmlUrl]')
  outlines.forEach(outline => {
    const name = outline.getAttribute('text') || outline.getAttribute('title') || 'Unknown'
    const url = outline.getAttribute('xmlUrl')
    if (url) {
      feeds.push({ name, url })
    }
  })
  
  return feeds
}

function parseRSS(xmlText, feedName) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xmlText, 'text/xml')
  const items = []

  const rssItems = doc.querySelectorAll('item')
  rssItems.forEach(item => {
    items.push({
      title: item.querySelector('title')?.textContent || '',
      link: item.querySelector('link')?.textContent || '',
      description: item.querySelector('description')?.textContent || '',
      pubDate: item.querySelector('pubDate')?.textContent || '',
      author: feedName,
    })
  })

  const atomEntries = doc.querySelectorAll('entry')
  atomEntries.forEach(entry => {
    const link = entry.querySelector('link')?.getAttribute('href') || ''
    items.push({
      title: entry.querySelector('title')?.textContent || '',
      link,
      description: entry.querySelector('summary')?.textContent || entry.querySelector('content')?.textContent || '',
      pubDate: entry.querySelector('published')?.textContent || entry.querySelector('updated')?.textContent || '',
      author: feedName,
    })
  })

  return items
}

function App() {
  const [feeds, setFeeds] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : DEFAULT_FEEDS
  })
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedFeed, setSelectedFeed] = useState('all')
  const fileInputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feeds))
  }, [feeds])

  useEffect(() => {
    async function fetchFeeds() {
      setLoading(true)
      const allPosts = []

      await Promise.all(
        feeds.map(async (feed) => {
          try {
            const response = await fetch(CORS_PROXY + encodeURIComponent(feed.url))
            const text = await response.text()
            const items = parseRSS(text, feed.name)
            allPosts.push(...items)
          } catch (err) {
            console.error(`Failed to fetch ${feed.name}:`, err)
          }
        })
      )

      allPosts.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate))
      setPosts(allPosts)
      setLoading(false)
    }

    if (feeds.length > 0) {
      fetchFeeds()
    } else {
      setPosts([])
      setLoading(false)
    }
  }, [feeds])

  const handleImportOPML = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target.result
      const importedFeeds = parseOPML(text)
      if (importedFeeds.length > 0) {
        setFeeds(importedFeeds)
        setSelectedFeed('all')
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  const triggerImport = () => {
    fileInputRef.current?.click()
  }

  const filteredPosts = selectedFeed === 'all' 
    ? posts 
    : posts.filter(p => p.author === selectedFeed)

  return (
    <div className="app">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImportOPML}
        accept=".opml,.xml"
        style={{ display: 'none' }}
      />
      <Sidebar 
        feeds={feeds} 
        selectedFeed={selectedFeed} 
        onSelectFeed={setSelectedFeed}
        onImportOPML={triggerImport}
      />
      <Feed posts={filteredPosts} loading={loading} />
      <RightSidebar feeds={feeds} posts={posts} />
    </div>
  )
}

export default App

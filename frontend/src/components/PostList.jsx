import PostCard from './PostCard'
import './PostList.css'

function PostList({ posts, onEdit, onDelete }) {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p>No posts yet. Create your first post above!</p>
      </div>
    )
  }

  return (
    <div className="post-list">
      <h2 className="section-title">All Posts</h2>
      <div className="posts-grid">
        {posts.map(post => (
          <PostCard
            key={post._id}
            post={post}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default PostList


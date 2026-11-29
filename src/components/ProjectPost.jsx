import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import {
  CommentIcon,
  ExternalLinkIcon,
  GlobeIcon,
  MoreIcon,
  PushPinIcon,
  ShareIcon,
  ThumbsUpIcon,
} from './Icons'
import { REACTIONS, ReactionBadge } from './ReactionIcons'

export default function ProjectPost({
  project,
  reaction,
  reactionCounts = {},
  reactionsLoading = false,
  isPinned = false,
  isHighlighted = false,
  onReact,
  onShare,
  onTagClick,
  defaultCommentsOpen = false,
}) {
  const [commentsOpen, setCommentsOpen] = useState(defaultCommentsOpen)
  const [trayOpen, setTrayOpen] = useState(false)
  const [breakdownOpen, setBreakdownOpen] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const reactionWrapRef = useRef(null)
  const breakdownRef = useRef(null)
  const longPressTimerRef = useRef(null)
  const longPressTriggeredRef = useRef(false)
  const touchStartPosRef = useRef({ x: 0, y: 0 })

  const activeReaction = REACTIONS.find((r) => r.id === reaction)

  const totalReactions = Object.values(reactionCounts).reduce((sum, n) => sum + (Number(n) || 0), 0)
  const topReactions = Object.entries(reactionCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type]) => type)

  useEffect(() => {
    if (!trayOpen) return
    const handleOutsidePointer = (e) => {
      if (reactionWrapRef.current && !reactionWrapRef.current.contains(e.target)) {
        setTrayOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') setTrayOpen(false)
    }
    document.addEventListener('pointerdown', handleOutsidePointer)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [trayOpen])

  useEffect(() => {
    if (!breakdownOpen) return
    const handleOutside = (e) => {
      if (breakdownRef.current && !breakdownRef.current.contains(e.target)) {
        setBreakdownOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setBreakdownOpen(false)
    }
    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [breakdownOpen])

  const clearLongPress = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  const handleTouchStart = (e) => {
    const touch = e.touches[0]
    if (!touch) return
    longPressTriggeredRef.current = false
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY }
    clearLongPress()
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true
      setTrayOpen(true)
    }, 360)
  }

  const handleTouchMove = (e) => {
    const touch = e.touches[0]
    if (!touch) return
    const dx = Math.abs(touch.clientX - touchStartPosRef.current.x)
    const dy = Math.abs(touch.clientY - touchStartPosRef.current.y)
    if (dx > 10 || dy > 10) {
      clearLongPress()
    }
  }

  const handleTouchEnd = () => {
    clearLongPress()
  }

  const handlePrimaryLike = () => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false
      return
    }
    if (reaction) {
      onReact(project.id, null)
    } else {
      onReact(project.id, 'like')
    }
    setTrayOpen(false)
  }

  const pickReaction = (type) => {
    onReact(project.id, reaction === type ? null : type)
    setTrayOpen(false)
  }

  const MediaContent = (
    <>
      {!imgLoaded && <div className="fb-skeleton fb-skeleton-media" aria-hidden="true" />}
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        onLoad={() => setImgLoaded(true)}
        style={{ opacity: imgLoaded ? 1 : 0 }}
      />
    </>
  )

  const displayBadges = topReactions.length > 0
    ? topReactions
    : activeReaction
      ? [activeReaction.id]
      : []

  const effectiveTotal = totalReactions > 0 ? totalReactions : activeReaction ? 1 : 0

  const breakdownEntries = Object.entries(reactionCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])

  return (
    <article
      className={`fb-card fb-post ${isHighlighted ? 'is-highlighted' : ''}`}
      id={`project-${project.id}`}
    >
      {isPinned && (
        <div className="fb-pinned-row">
          <PushPinIcon size={13} />
          <span>Pinned post</span>
        </div>
      )}
      <header className="fb-post-header">
        <div className="fb-post-author">
          <img className="fb-composer-avatar" src={profile.avatar} alt="" />
          <div className="fb-post-author-info">
            <p className="fb-post-author-line">
              <strong>{profile.name}</strong>
            </p>
            <div className="fb-post-meta">
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
              <span aria-hidden="true">·</span>
              <GlobeIcon size={13} />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="fb-post-menu-btn"
          aria-label={`Copy link to ${project.name}`}
          title="Copy project link"
          onClick={() => onShare(project)}
        >
          <MoreIcon size={18} />
        </button>
      </header>

      <div className="fb-post-body">
        <p>{project.description}</p>
        <div className="fb-post-tags">
          {project.stack.map((tech) => (
            <button
              key={tech}
              type="button"
              className="fb-hashtag"
              onClick={() => onTagClick(tech)}
            >
              #{tech.replace(/\s+/g, '')}
            </button>
          ))}
        </div>
      </div>

      <div className="fb-post-preview">
        {project.url ? (
          <a
            className="fb-preview-media"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.name} website`}
          >
            {MediaContent}
          </a>
        ) : (
          <button
            type="button"
            className="fb-preview-media"
            onClick={() => setCommentsOpen((prev) => !prev)}
            aria-label={`View ${project.name} case study`}
          >
            {MediaContent}
          </button>
        )}

        <div className="fb-preview-footer">
          {project.url ? (
            <a
              className="fb-preview-footer-text"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="fb-preview-domain">{project.domain}</div>
              <div className="fb-preview-name">{project.name}: {project.subtitle}</div>
              <div className="fb-preview-sub">
                {project.features.slice(0, 3).join(' · ')}
              </div>
            </a>
          ) : (
            <button
              type="button"
              className="fb-preview-footer-text"
              onClick={() => setCommentsOpen((prev) => !prev)}
            >
              <div className="fb-preview-domain">{project.domain}</div>
              <div className="fb-preview-name">{project.name}: {project.subtitle}</div>
              <div className="fb-preview-sub">
                {project.features.slice(0, 3).join(' · ')}
              </div>
            </button>
          )}

          {project.url ? (
            <a
              className="fb-btn fb-btn-secondary"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              <span>Visit</span>
              <ExternalLinkIcon size={15} />
            </a>
          ) : (
            <button
              type="button"
              className="fb-btn fb-btn-secondary"
              onClick={() => setCommentsOpen((prev) => !prev)}
            >
              <span>Details</span>
            </button>
          )}
        </div>
      </div>

      <div className="fb-post-stats">
        <div className="fb-reactions-summary" ref={breakdownRef}>
          {reactionsLoading ? (
            <span className="fb-skeleton fb-skeleton-pill" aria-label="Loading reactions" />
          ) : effectiveTotal > 0 ? (
            <>
              <button
                type="button"
                className="fb-reactions-trigger"
                onClick={() => setBreakdownOpen((prev) => !prev)}
                aria-expanded={breakdownOpen}
              >
                <span className="fb-reaction-icons" aria-hidden="true">
                  {displayBadges.map((type) => (
                    <span className="fb-reaction-badge-sm" key={type}>
                      <ReactionBadge type={type} size={18} />
                    </span>
                  ))}
                </span>
                <span>
                  {activeReaction
                    ? effectiveTotal > 1
                      ? `You and ${effectiveTotal - 1} ${effectiveTotal - 1 === 1 ? 'other' : 'others'}`
                      : `You (${activeReaction.label})`
                    : `${effectiveTotal}`}
                </span>
              </button>

              {breakdownOpen && (
                <div className="fb-reaction-breakdown" role="dialog" aria-label="Reaction breakdown">
                  {(breakdownEntries.length > 0
                    ? breakdownEntries
                    : [[activeReaction.id, 1]]
                  ).map(([type, count]) => {
                    const meta = REACTIONS.find((r) => r.id === type)
                    if (!meta) return null
                    return (
                      <div className="fb-breakdown-row" key={type}>
                        <ReactionBadge type={type} size={18} />
                        <span className="fb-breakdown-label">{meta.label}</span>
                        <span className="fb-breakdown-count">{count}</span>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          ) : (
            <button
              type="button"
              className="fb-reactions-trigger"
              onClick={handlePrimaryLike}
            >
              Be the first to react
            </button>
          )}
        </div>

        <div className="fb-post-stats-right">
          <button
            type="button"
            className="fb-stat-link"
            onClick={() => setCommentsOpen((prev) => !prev)}
          >
            {commentsOpen ? 'Hide case study' : 'View case study'}
          </button>
        </div>
      </div>

      <div className="fb-post-actions">
        <div
          ref={reactionWrapRef}
          className="fb-reaction-wrap"
          onMouseEnter={() => setTrayOpen(true)}
          onMouseLeave={() => setTrayOpen(false)}
        >
          {trayOpen && (
            <div className="fb-reaction-tray" role="group" aria-label="Choose a reaction">
              {REACTIONS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`fb-reaction-pick is-${item.id}`}
                  style={{ '--i': idx }}
                  aria-label={item.label}
                  onClick={() => pickReaction(item.id)}
                >
                  <ReactionBadge type={item.id} size={36} />
                  <span className="fb-reaction-tooltip">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className={`fb-action-btn ${activeReaction ? 'is-reacted' : ''}`}
            style={activeReaction ? { color: activeReaction.color } : undefined}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onContextMenu={(e) => e.preventDefault()}
            onClick={handlePrimaryLike}
          >
            {activeReaction ? (
              <span className="fb-btn-reaction-icon">
                <ReactionBadge type={activeReaction.id} size={18} />
              </span>
            ) : (
              <ThumbsUpIcon size={18} filled={false} />
            )}
            <span>{activeReaction ? activeReaction.label : 'Like'}</span>
          </button>
        </div>

        <button
          type="button"
          className="fb-action-btn"
          aria-expanded={commentsOpen}
          onClick={() => setCommentsOpen((prev) => !prev)}
        >
          <CommentIcon size={18} />
          <span>Comment</span>
        </button>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => onShare(project)}
        >
          <ShareIcon size={18} />
          <span>Share</span>
        </button>
      </div>

      {commentsOpen && (
        <div className="fb-comments-section" aria-label={`${project.name} case study comments`}>
          <div className="fb-comment-row">
            <img className="fb-comment-avatar" src={profile.avatar} alt="" />
            <div className="fb-comment-bubble">
              <span className="fb-comment-author">{profile.name} · Problem &amp; Solution</span>
              <p style={{ margin: '0 0 6px' }}><strong>Challenge:</strong> {project.challenge}</p>
              <p style={{ margin: 0 }}><strong>Solution:</strong> {project.solution}</p>
            </div>
          </div>

          <div className="fb-comment-row">
            <img className="fb-comment-avatar" src={profile.avatar} alt="" />
            <div className="fb-comment-bubble">
              <span className="fb-comment-author">{profile.name} · {project.role}</span>
              <p style={{ margin: '0 0 6px' }}><strong>Features:</strong> {project.features.join(' · ')}</p>
              <p style={{ margin: 0 }}><strong>Outcome:</strong> {project.outcome}</p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

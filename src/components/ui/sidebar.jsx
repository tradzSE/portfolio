import { createContext, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const SidebarContext = createContext(undefined)
const VariantContext = createContext('desktop')

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider')
  }
  return context
}

export function SidebarProvider({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}) {
  const [openState, setOpenState] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const open = openProp !== undefined ? openProp : openState
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState

  return (
    <SidebarContext.Provider
      value={{ open, setOpen, mobileOpen, setMobileOpen, animate }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

export function Sidebar({ children, open, setOpen, animate = true }) {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  )
}

export function SidebarBody({ className = '', children, ...props }) {
  return (
    <>
      <DesktopSidebar className={className} {...props}>
        {children}
      </DesktopSidebar>
      <MobileSidebar className={className} {...props}>
        {children}
      </MobileSidebar>
    </>
  )
}

export function DesktopSidebar({ className = '', children, ...props }) {
  const { open, setOpen, animate } = useSidebar()

  return (
    <VariantContext.Provider value="desktop">
      <motion.aside
        className={`ui-desktop-sidebar ${className}`.trim()}
        initial={false}
        animate={{
          width: animate ? (open ? '280px' : '72px') : '280px',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-label="Primary navigation"
        {...props}
      >
        <motion.div
          aria-hidden="true"
          className="ui-sidebar-motion-bg"
          initial={false}
          animate={{
            opacity: open ? 0.9 : 0.45,
            scale: open ? 1.05 : 1,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          aria-hidden="true"
          className="ui-sidebar-motion-glow"
          animate={{
            y: open ? [0, -18, 0] : [0, -8, 0],
            opacity: open ? [0.55, 0.85, 0.55] : [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <div className="ui-sidebar-content-layer">{children}</div>
      </motion.aside>
    </VariantContext.Provider>
  )
}

export function MobileSidebar({ className = '', children, brand, headerActions, ...props }) {
  const { mobileOpen, setMobileOpen } = useSidebar()

  return (
    <VariantContext.Provider value="mobile">
      <div className="ui-mobile-bar" {...props}>
        <div className="ui-mobile-bar-inner">
          <div className="ui-mobile-brand">{brand}</div>
          <div className="ui-mobile-actions">
            {headerActions}
            <button
              type="button"
              className="icon-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className={`ui-mobile-drawer ${className}`.trim()}
            >
              <div className="ui-mobile-drawer-close">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={19} />
                </button>
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </VariantContext.Provider>
  )
}

export function SidebarLink({
  icon,
  label,
  badge,
  active = false,
  href,
  onClick,
  target,
  rel,
  className = '',
}) {
  const { open, animate, setMobileOpen } = useSidebar()
  const variant = useContext(VariantContext)
  const showLabel = variant === 'mobile' ? true : animate ? open : true

  const content = (
    <>
      {active && (
        <motion.span
          layoutId={`sidebar-active-bg-${variant}`}
          className="ui-sidebar-active-bg"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          aria-hidden="true"
        />
      )}
      <span className="ui-sidebar-icon">{icon}</span>
      <motion.span
        initial={false}
        animate={{
          opacity: showLabel ? 1 : 0,
          width: showLabel ? 'auto' : 0,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="ui-sidebar-label"
      >
        <span>{label}</span>
        {badge ? <span className="nav-count">{badge}</span> : null}
      </motion.span>
    </>
  )

  const classes = `ui-sidebar-link ${active ? 'is-active' : ''} ${className}`.trim()

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onClick={(e) => {
          onClick?.(e)
          if (variant === 'mobile') setMobileOpen(false)
        }}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      aria-current={active ? 'page' : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (variant === 'mobile') setMobileOpen(false)
      }}
    >
      {content}
    </button>
  )
}

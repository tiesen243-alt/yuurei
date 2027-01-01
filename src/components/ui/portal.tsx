import * as React from 'react'

const DEFAULT_PORTAL_HOST = 'INTERNAL_PRIMITIVE_DEFAULT_HOST_NAME'

type PortalMap = Map<string, React.ReactNode>
type PortalHostMap = Map<string, PortalMap>

interface PortalContextValue {
  map: PortalHostMap
  updatePortal: (
    hostName: string,
    name: string,
    children: React.ReactNode
  ) => void
  removePortal: (hostName: string, name: string) => void
}

const PortalContext = React.createContext<PortalContextValue | null>(null)

function usePortal() {
  const context = React.use(PortalContext)
  if (!context)
    throw new Error('Portal components must be used inside PortalProvider')
  return context
}

function PortalProvider({
  name,
  hostName = DEFAULT_PORTAL_HOST,
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [map, setMap] = React.useState<PortalHostMap>(
    () => new Map([[DEFAULT_PORTAL_HOST, new Map<string, React.ReactNode>()]])
  )

  const updatePortal = React.useCallback(
    (hostName: string, name: string, child: React.ReactNode) => {
      setMap((prev) => {
        const next = new Map(prev)
        const portal = new Map(next.get(hostName) ?? [])

        portal.set(name, child)
        next.set(hostName, portal)

        return next
      })
    },
    []
  )

  const removePortal = React.useCallback((hostName: string, name: string) => {
    setMap((prev) => {
      const next = new Map(prev)
      const portal = new Map(next.get(hostName) ?? [])

      portal.delete(name)
      next.set(hostName, portal)

      return next
    })
  }, [])

  const value = React.useMemo(
    () => ({ map, updatePortal, removePortal }),
    [map, updatePortal, removePortal]
  )

  return <PortalContext value={value}>{children}</PortalContext>
}

function PortalHost({
  name = DEFAULT_PORTAL_HOST,
}: { name?: string }) {
  const { map } = usePortal()

  const portalMap = map.get(name)
  if (!portalMap?.size) return null

  return Array.from(portalMap.entries()).map(([portalName, children]) => (
    <React.Fragment key={portalName}>{children}</React.Fragment>
  ))
}

function Portal({
  name,
  hostName = DEFAULT_PORTAL_HOST,
  children,
}: Readonly<{ name: string; hostName?: string; children: React.ReactNode }>) {
  const { updatePortal, removePortal } = usePortal()

  React.useEffect(() => {
    updatePortal(hostName, name, children)
    return () => removePortal(hostName, name)
  }, [hostName, name, children, updatePortal, removePortal])

  return null
}

export { PortalProvider, PortalHost, Portal }

'use client'

import * as React from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export interface SearchableComponent {
  name: string
  title: string
  description: string
}

export function useComponentSearch(components: SearchableComponent[]) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const urlQuery = searchParams.get('q') || ''

  const [localState, setLocalState] = React.useState<{ base: string; value: string }>({
    base: urlQuery,
    value: urlQuery,
  })
  const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const query = localState.base === urlQuery ? localState.value : urlQuery

  React.useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [])

  const filteredComponents = React.useMemo(() => {
    if (!query.trim()) return components

    const lowerQuery = query.toLowerCase()
    return components.filter((component) => {
      const nameMatch = component.name.toLowerCase().includes(lowerQuery)
      const titleMatch = component.title.toLowerCase().includes(lowerQuery)
      const descMatch = component.description.toLowerCase().includes(lowerQuery)
      return nameMatch || titleMatch || descMatch
    })
  }, [components, query])

  const updateQuery = React.useCallback(
    (newQuery: string) => {
      setLocalState({ base: urlQuery, value: newQuery })

      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }

      debounceRef.current = setTimeout(() => {
        const params = new URLSearchParams(searchParams.toString())
        if (newQuery.trim()) {
          params.set('q', newQuery)
        } else {
          params.delete('q')
        }
        const qs = params.toString()
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
      }, 150)
    },
    [pathname, router, searchParams, urlQuery]
  )

  return {
    query,
    setQuery: updateQuery,
    filteredComponents,
    hasResults: filteredComponents.length > 0,
  }
}

'use client'

import * as React from 'react'
import { Input } from '@/registry/new-york/ui/input'
import { Kbd, KbdGroup } from '@/registry/new-york/ui/kbd'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/registry/new-york/ui/button'

interface ComponentSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function ComponentSearch({ value, onChange, placeholder }: ComponentSearchProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      e.preventDefault()
      inputRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleClear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <MagnifyingGlassIcon
          aria-hidden="true"
          className="text-muted-foreground pointer-events-none absolute left-3 size-4"
        />
        <Input
          ref={inputRef}
          type="text"
          aria-label="Filter components"
          placeholder={placeholder || 'Filter components...'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pr-24 pl-9"
        />
        <div className="absolute right-2 flex items-center gap-1">
          {value && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="h-6 w-6 p-0"
              aria-label="Clear search"
            >
              <XMarkIcon aria-hidden="true" className="text-muted-foreground size-3.5" />
            </Button>
          )}
          <KbdGroup className="hidden sm:flex">
            <Kbd className="text-xs">/</Kbd>
          </KbdGroup>
        </div>
      </div>
    </div>
  )
}

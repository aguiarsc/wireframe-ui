'use client'

import * as React from 'react'
import { useTheme } from 'next-themes'
import { Toaster as Sonner, toast, type ToasterProps } from 'sonner'

import {
  ExclamationTriangleIcon,
  CheckIcon,
  ArrowPathIcon,
  InformationCircleIcon,
  XMarkIcon,
  BellIcon,
} from '@heroicons/react/24/outline'
import { Button } from '@/registry/new-york/ui/button'
import { Text } from '@/registry/new-york/ui/text'

export type ToasterComponentProps = ToasterProps

const Toaster = ({ ...props }: ToasterComponentProps) => {
  const { theme = 'system' } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      icons={{
        success: <CheckIcon aria-hidden="true" className="size-4" />,
        info: <InformationCircleIcon aria-hidden="true" className="size-4" />,
        warning: <ExclamationTriangleIcon aria-hidden="true" className="size-4" />,
        error: <XMarkIcon aria-hidden="true" className="size-4" />,
        loading: (
          <ArrowPathIcon
            aria-hidden="true"
            className="size-4 animate-spin motion-reduce:animate-none"
          />
        ),
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

// Wireframe helper component
export interface SonnerWireframeExampleProps {
  triggerIcon?: React.ReactNode
}

function SonnerWireframeExample({ triggerIcon }: SonnerWireframeExampleProps) {
  return (
    <Button
      variant="outline"
      aria-label="Show wireframe toast notification"
      onClick={() =>
        toast(
          <div className="flex items-center gap-2">
            <Text width="md" />
          </div>,
          {
            description: (
              <div className="space-y-1">
                <Text width="lg" color="muted" className="block" />
                <Text width="sm" color="muted" className="block" />
              </div>
            ),
          }
        )
      }
    >
      {triggerIcon || <BellIcon aria-hidden="true" className="text-muted-foreground size-4" />}
      <Text width="xs" />
    </Button>
  )
}

export { Toaster, SonnerWireframeExample }

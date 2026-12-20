'use client'

import * as React from 'react'
import { Button } from '@/registry/new-york/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/new-york/ui/tabs'
import { CheckIcon, ClipboardDocumentIcon, CommandLineIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

interface InstallationCommandProps {
  name: string
}

const packageManagers = [
  {
    value: 'pnpm',
    label: 'pnpm',
    prefixClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    value: 'npm',
    label: 'npm',
    prefixClass: 'text-red-700 dark:text-red-400',
  },
  {
    value: 'yarn',
    label: 'yarn',
    prefixClass: 'text-sky-700 dark:text-sky-400',
  },
  {
    value: 'bun',
    label: 'bun',
    prefixClass: 'text-orange-700 dark:text-orange-300',
  },
] as const

export function InstallationCommand({ name }: InstallationCommandProps) {
  const [activeTab, setActiveTab] = React.useState('pnpm')
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const getCommandParts = (pm: string) => {
    const baseCommand = `shadcn@latest add https://wireframe-ui.vercel.app/r/${name}.json`
    switch (pm) {
      case 'pnpm':
        return { prefix: 'pnpm', suffix: ` dlx ${baseCommand}` }
      case 'npm':
        return { prefix: 'npx', suffix: ` ${baseCommand}` }
      case 'yarn':
        return { prefix: 'yarn', suffix: ` dlx ${baseCommand}` }
      case 'bun':
        return { prefix: 'bunx', suffix: ` ${baseCommand}` }
      default:
        return { prefix: 'npx', suffix: ` ${baseCommand}` }
    }
  }

  const getFullCommand = (pm: string) => {
    const parts = getCommandParts(pm)
    return parts.prefix + parts.suffix
  }

  const copyToClipboard = async () => {
    const command = getFullCommand(activeTab)
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(command)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = command
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setCopied(false)
      }, 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Tabs defaultValue="pnpm" className="w-full" onValueChange={setActiveTab}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-black dark:bg-white">
            <CommandLineIcon aria-hidden="true" className="size-4 text-white dark:text-black" />
          </div>
          <TabsList className="h-7">
            {packageManagers.map((pm) => (
              <TabsTrigger key={pm.value} value={pm.value} className="h-6 px-2.5 text-xs">
                {pm.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="hover:bg-muted h-7 w-7 p-0"
          onClick={copyToClipboard}
          aria-label={copied ? 'Copied installation command' : 'Copy installation command'}
        >
          {copied ? (
            <CheckIcon aria-hidden="true" className="size-4 text-green-600 dark:text-green-400" />
          ) : (
            <ClipboardDocumentIcon aria-hidden="true" className="size-4" />
          )}
          <span className="sr-only" aria-live="polite">
            {copied ? 'Copied' : 'Copy'}
          </span>
        </Button>
      </div>
      {packageManagers.map((pm) => {
        const parts = getCommandParts(pm.value)
        return (
          <TabsContent key={pm.value} value={pm.value} className="mt-0">
            <div className="bg-muted relative overflow-hidden rounded-md px-3 py-3">
              <code className="block overflow-x-auto font-mono text-xs whitespace-nowrap">
                <span className={cn('font-semibold', pm.prefixClass)}>{parts.prefix}</span>
                {parts.suffix}
              </code>
            </div>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}

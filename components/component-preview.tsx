'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/new-york/ui/card'
import { InstallationCommand } from './installation-command'
import { cn } from '@/lib/utils'
import { Button } from '@/registry/new-york/ui/button'

interface ComponentPreviewProps {
  name: string
  title: string
  description: string
  children: React.ReactNode
  className?: string
  apiProps?: Array<{ name: string; type: string; description?: string }>
}

export function ComponentPreview({
  name,
  title,
  description,
  children,
  className,
  apiProps,
}: ComponentPreviewProps) {
  const [showApi, setShowApi] = React.useState(false)

  return (
    <Card id={name} className={cn('flex scroll-mt-20 flex-col bg-transparent', className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-1">
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription className="text-sm">{description}</CardDescription>
          </div>
          {apiProps && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowApi((prev) => !prev)}
              className="rounded-full"
            >
              {showApi ? 'Preview' : 'API'}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        {showApi && apiProps ? (
          <div className="space-y-4 rounded-md border p-4 sm:p-6">
            <div>
              <h3 className="mb-2 text-lg font-semibold">API Reference</h3>
              <p className="text-muted-foreground text-sm">{description}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b text-sm font-medium">
                    <th className="pr-3 pb-2 font-medium">Prop</th>
                    <th className="pr-3 pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {apiProps.map((prop) => (
                    <tr key={prop.name} className="align-top">
                      <td className="py-2 pr-3 font-mono whitespace-nowrap">{prop.name}</td>
                      <td className="text-muted-foreground py-2 pr-3 font-mono break-words">
                        {prop.type}
                      </td>
                      <td className="text-muted-foreground py-2 break-words">
                        {prop.description || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <>
            <div className="flex min-h-[120px] items-center justify-center rounded-md border p-6">
              {children}
            </div>
            <div className="space-y-2">
              <p className="text-muted-foreground text-xs font-medium">Installation</p>
              <InstallationCommand name={name} />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

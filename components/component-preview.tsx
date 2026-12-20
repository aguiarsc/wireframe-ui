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
    <Card id={name} className={cn('flex min-w-0 scroll-mt-20 flex-col bg-transparent', className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription className="text-sm">{description}</CardDescription>
          </div>
          {apiProps && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowApi((prev) => !prev)}
              className="shrink-0 rounded-full"
            >
              {showApi ? 'Preview' : 'API'}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex min-w-0 flex-1 flex-col gap-4">
        {showApi && apiProps ? (
          <div className="min-w-0 space-y-4 overflow-hidden rounded-md border p-4 sm:p-5">
            <div>
              <h3 className="mb-2 text-lg font-semibold">API Reference</h3>
              <p className="text-muted-foreground text-sm">{description}</p>
            </div>
            <div className="w-full min-w-0 overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b text-xs font-medium">
                    <th className="w-[26%] pr-2 pb-2 font-medium">Prop</th>
                    <th className="w-[34%] pr-2 pb-2 font-medium">Type</th>
                    <th className="w-[40%] pb-2 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {apiProps.map((prop) => (
                    <tr key={prop.name} className="align-top">
                      <td className="py-2 pr-2 font-mono break-words">{prop.name}</td>
                      <td className="text-muted-foreground py-2 pr-2 font-mono break-all">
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
            <div className="flex min-h-[120px] w-full min-w-0 items-center justify-center overflow-hidden rounded-md border p-4 sm:p-6">
              {children}
            </div>
            <div className="min-w-0 space-y-2">
              <p className="text-muted-foreground text-xs font-medium">Installation</p>
              <InstallationCommand name={name} />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

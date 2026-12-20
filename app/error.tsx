'use client'

import { Button } from '@/registry/new-york/ui/button'

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Something went wrong</h1>
      <p className="text-muted-foreground max-w-md text-sm sm:text-base">
        An unexpected error occurred while rendering this page.
      </p>
      <Button type="button" onClick={reset}>
        Try again
      </Button>
    </main>
  )
}

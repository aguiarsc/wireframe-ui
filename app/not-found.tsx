import Link from 'next/link'
import { SiteNav } from '@/components/site-nav'
import { Button } from '@/registry/new-york/ui/button'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 text-center">
        <p className="text-muted-foreground font-mono text-sm">404</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
        <p className="text-muted-foreground max-w-md text-sm sm:text-base">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/components">Browse Components</Link>
          </Button>
        </div>
      </main>
    </>
  )
}

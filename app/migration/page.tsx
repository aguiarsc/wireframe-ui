import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { CodeBlock, InlineCode } from '@/components/code-block'
import { CollapsibleCode, LoginFormProduction } from '@/components/migration-examples'
import { Button } from '@/registry/new-york/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/new-york/ui/card'
import { Input } from '@/registry/new-york/ui/input'
import { Label } from '@/registry/new-york/ui/label'
import { Text } from '@/registry/new-york/ui/text'
import { Badge } from '@/registry/new-york/ui/badge'
import { CheckIcon } from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'Migration Guide',
  description:
    'Learn how to convert wireframe-ui prototypes into production React components while keeping ~85% of your layout and structure unchanged.',
  alternates: {
    canonical: '/migration',
  },
}

const WIREFRAME_LOGIN_CODE = `<Card className="w-full">
  <CardHeader>
    <CardTitle><Text width="md" /></CardTitle>
    <CardDescription>
      <Text width="lg" color="muted" />
    </CardDescription>
  </CardHeader>
  <CardContent className="space-y-4">
    <div className="space-y-2">
      <Label><Text width="xs" /></Label>
      <Input variant="wireframe" />
    </div>
    <Button className="w-full">
      <Text width="sm" />
    </Button>
  </CardContent>
</Card>`

const PRODUCTION_LOGIN_CODE = `const [email, setEmail] = useState('')
const [isLoading, setIsLoading] = useState(false)

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  setIsLoading(true)
  setTimeout(() => setIsLoading(false), 1500)
}

return (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>Welcome Back</CardTitle>
      <CardDescription>
        Sign in to continue to your account
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </CardContent>
  </Card>
)`

export default function MigrationPage() {
  return (
    <>
      <SiteNav />
      <main className="container mx-auto w-full max-w-6xl min-w-0 space-y-12 px-4 py-8 sm:space-y-16 sm:px-6 sm:py-12 lg:px-8">
        {/* Hero Section */}
        <section className="space-y-3 text-center sm:space-y-4">
          <Badge variant="outline" className="mx-auto">
            Migration Guide
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Wireframe to Production</h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg">
            See how wireframe components transform into production code. Same structure, real
            content.
          </p>
        </section>

        {/* Key Stats */}
        <div className="grid gap-4 sm:gap-8 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-muted-foreground text-xs font-medium sm:text-sm">
                Code Reuse
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold sm:text-3xl">85%</div>
              <p className="text-muted-foreground text-xs">Structure stays unchanged</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-muted-foreground text-xs font-medium sm:text-sm">
                Conversion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold sm:text-3xl">15%</div>
              <p className="text-muted-foreground text-xs">Placeholders → real content</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Reference */}
        <section id="quick-reference" className="scroll-mt-20 space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold sm:text-2xl">Quick Reference</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Common component conversions at a glance
            </p>
          </div>

          <div className="w-full min-w-0 overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[420px]">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="p-2 text-left text-xs font-medium sm:p-4 sm:text-sm">Wireframe</th>
                  <th className="p-2 text-left text-xs font-medium sm:p-4 sm:text-sm">
                    Production
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-2 sm:p-4">
                    <InlineCode code='<Text width="lg" />' />
                  </td>
                  <td className="p-2 sm:p-4">
                    <InlineCode code="<h1>{title}</h1>" />
                  </td>
                </tr>
                <tr>
                  <td className="p-2 sm:p-4">
                    <InlineCode code='<Media type="image" />' />
                  </td>
                  <td className="p-2 sm:p-4">
                    <InlineCode code="<img src={url} alt={alt} />" />
                  </td>
                </tr>
                <tr>
                  <td className="p-2 sm:p-4">
                    <InlineCode code="<ItemTitleWireframe />" />
                  </td>
                  <td className="p-2 sm:p-4">
                    <InlineCode code="<ItemTitle>{name}</ItemTitle>" />
                  </td>
                </tr>
                <tr>
                  <td className="p-2 sm:p-4">
                    <InlineCode code='<Input variant="wireframe" />' />
                  </td>
                  <td className="p-2 sm:p-4">
                    <InlineCode code="<Input value={val} onChange={fn} />" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Real-World Example */}
        <section id="real-world-example" className="scroll-mt-20 space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold sm:text-2xl">Real-World Example: Login Form</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Complete login form showing full conversion from wireframe to production
            </p>
          </div>

          <div className="grid gap-4 *:min-w-0 sm:gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Wireframe</Badge>
                <span className="text-muted-foreground text-sm">Pure placeholder</span>
              </div>
              <LoginFormWireframe />
              <CollapsibleCode>
                <CodeBlock lang="tsx" code={WIREFRAME_LOGIN_CODE} />
              </CollapsibleCode>
            </div>

            <div className="min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <Badge>Production</Badge>
                <span className="text-muted-foreground text-sm">Fully functional</span>
              </div>
              <LoginFormProduction />
              <CollapsibleCode>
                <CodeBlock lang="tsx" code={PRODUCTION_LOGIN_CODE} />
              </CollapsibleCode>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
                <CheckIcon aria-hidden="true" className="size-4" />
                What Changed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs sm:text-sm">
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                <span className="font-medium">Removed:</span>
                <span className="text-muted-foreground">
                  4 <code>{'<Text>'}</code> components, <code>variant=&quot;wireframe&quot;</code>{' '}
                  prop
                </span>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                <span className="font-medium">Added:</span>
                <span className="text-muted-foreground">
                  State hooks, event handlers, form logic
                </span>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                <span className="font-medium">Unchanged:</span>
                <span className="text-muted-foreground">
                  Card structure, layout, spacing, classes
                </span>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </>
  )
}

function LoginFormWireframe() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <Text width="md" />
        </CardTitle>
        <CardDescription>
          <Text width="lg" color="muted" />
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>
            <Text width="xs" />
          </Label>
          <Input variant="wireframe" />
        </div>
        <Button type="button" className="w-full">
          <Text width="sm" />
        </Button>
      </CardContent>
    </Card>
  )
}

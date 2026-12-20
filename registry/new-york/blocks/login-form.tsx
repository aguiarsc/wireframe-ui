'use client'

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
import { Separator } from '@/registry/new-york/ui/separator'
import { Checkbox } from '@/registry/new-york/ui/checkbox'

import { LockClosedIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export function LoginForm() {
  return (
    <div className="flex min-h-[600px] w-full items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle>
            <Text width="md" emphasis="primary" />
          </CardTitle>
          <CardDescription>
            <Text width="lg" color="muted" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label htmlFor="login-email">
                <Text width="xs" />
              </Label>
              <Input
                id="login-email"
                type="email"
                variant="wireframe"
                skeletonIcon={
                  <EnvelopeIcon aria-hidden="true" className="text-muted-foreground size-4" />
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">
                <Text width="xs" />
              </Label>
              <Input
                id="login-password"
                type="password"
                variant="wireframe"
                skeletonIcon={
                  <LockClosedIcon aria-hidden="true" className="text-muted-foreground size-4" />
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="login-remember" />
                <Label htmlFor="login-remember" className="cursor-pointer">
                  <Text width="sm" size="sm" />
                </Label>
              </div>
              <Button type="button" variant="link" className="h-auto p-0">
                <Text width="xs" size="sm" />
              </Button>
            </div>
            <Button type="submit" className="w-full">
              <Text width="sm" />
            </Button>
            <div className="py-1">
              <Separator />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline">
                <Text width="xs" />
              </Button>
              <Button type="button" variant="outline">
                <Text width="xs" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

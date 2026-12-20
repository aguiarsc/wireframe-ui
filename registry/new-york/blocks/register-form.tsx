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
import { Checkbox } from '@/registry/new-york/ui/checkbox'
import { UserIcon, LockClosedIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/new-york/ui/tabs'

export function RegisterForm() {
  return (
    <div className="flex min-h-[700px] w-full min-w-0 items-center justify-center p-4">
      <Card className="w-full max-w-md min-w-0">
        <CardHeader className="space-y-1">
          <CardTitle>
            <Text width="lg" emphasis="primary" />
          </CardTitle>
          <CardDescription>
            <Text width="xl" color="muted" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => e.preventDefault()}>
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="personal" aria-label="Personal information">
                  <Text width="xs" />
                </TabsTrigger>
                <TabsTrigger value="account" aria-label="Account credentials">
                  <Text width="xs" />
                </TabsTrigger>
              </TabsList>
              <TabsContent value="personal" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-firstname">
                    <Text width="xs" />
                  </Label>
                  <Input
                    id="register-firstname"
                    variant="wireframe"
                    skeletonIcon={
                      <UserIcon aria-hidden="true" className="text-muted-foreground size-4" />
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-lastname">
                    <Text width="xs" />
                  </Label>
                  <Input
                    id="register-lastname"
                    variant="wireframe"
                    skeletonIcon={
                      <UserIcon aria-hidden="true" className="text-muted-foreground size-4" />
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-email">
                    <Text width="xs" />
                  </Label>
                  <Input
                    id="register-email"
                    type="email"
                    variant="wireframe"
                    skeletonIcon={
                      <EnvelopeIcon aria-hidden="true" className="text-muted-foreground size-4" />
                    }
                  />
                </div>
              </TabsContent>
              <TabsContent value="account" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-password">
                    <Text width="xs" />
                  </Label>
                  <Input
                    id="register-password"
                    type="password"
                    variant="wireframe"
                    skeletonIcon={
                      <LockClosedIcon aria-hidden="true" className="text-muted-foreground size-4" />
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-confirm-password">
                    <Text width="sm" />
                  </Label>
                  <Input
                    id="register-confirm-password"
                    type="password"
                    variant="wireframe"
                    skeletonIcon={
                      <LockClosedIcon aria-hidden="true" className="text-muted-foreground size-4" />
                    }
                  />
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox id="register-terms" />
                  <Label htmlFor="register-terms" className="cursor-pointer leading-none">
                    <span className="flex flex-col gap-1">
                      <Text width="full" size="sm" />
                      <Text width="lg" size="xs" color="muted" />
                    </span>
                  </Label>
                </div>
              </TabsContent>
            </Tabs>
            <Button type="submit" className="mt-6 w-full">
              <Text width="sm" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

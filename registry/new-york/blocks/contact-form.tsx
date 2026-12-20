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
import { Textarea } from '@/registry/new-york/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/new-york/ui/select'
import { Bars3Icon, EnvelopeIcon } from '@heroicons/react/24/outline'

export function ContactForm() {
  return (
    <div className="container mx-auto flex min-h-[700px] w-full min-w-0 items-center justify-center p-4">
      <Card className="w-full max-w-2xl min-w-0">
        <CardHeader>
          <CardTitle>
            <Text width="lg" emphasis="primary" />
          </CardTitle>
          <CardDescription>
            <Text width="full" color="muted" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">
                  <Text width="xs" />
                </Label>
                <Input
                  id="contact-name"
                  variant="wireframe"
                  skeletonIcon={
                    <Bars3Icon aria-hidden="true" className="text-muted-foreground size-4" />
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">
                  <Text width="xs" />
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  variant="wireframe"
                  skeletonIcon={
                    <EnvelopeIcon aria-hidden="true" className="text-muted-foreground size-4" />
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">
                <Text width="xs" />
              </Label>
              <Select defaultValue="general">
                <SelectTrigger id="subject" aria-label="Subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">
                    <Text width="sm" />
                  </SelectItem>
                  <SelectItem value="support">
                    <Text width="sm" />
                  </SelectItem>
                  <SelectItem value="sales">
                    <Text width="sm" />
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">
                <Text width="xs" />
              </Label>
              <Textarea id="message" variant="wireframe" skeletonLines={5} />
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <Button type="button" variant="outline">
                <Text width="xs" />
              </Button>
              <Button type="submit">
                <Text width="sm" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

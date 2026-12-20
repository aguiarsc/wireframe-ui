import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'next-themes'
import { describe, expect, it, vi } from 'vitest'

import { AnimatedThemeToggler } from '@/components/animated-theme-toggler'
import { InstallationCommand } from '@/components/installation-command'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/new-york/ui/accordion'
import { Badge, BadgeWireframe } from '@/registry/new-york/ui/badge'
import { Button } from '@/registry/new-york/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york/ui/card'
import { Checkbox } from '@/registry/new-york/ui/checkbox'
import { Empty, EmptyDescription, EmptyTitle } from '@/registry/new-york/ui/empty'
import { Field, FieldError, FieldLabel } from '@/registry/new-york/ui/field'
import { Heading } from '@/registry/new-york/ui/heading'
import { Input } from '@/registry/new-york/ui/input'
import { Kbd, KbdGroup } from '@/registry/new-york/ui/kbd'
import { ListGroup } from '@/registry/new-york/ui/list-group'
import { Media } from '@/registry/new-york/ui/media'
import { Paragraph } from '@/registry/new-york/ui/paragraph'
import { Section } from '@/registry/new-york/ui/section'
import { Slider } from '@/registry/new-york/ui/slider'
import { Stack } from '@/registry/new-york/ui/stack'
import { Text } from '@/registry/new-york/ui/text'
import { Textarea } from '@/registry/new-york/ui/textarea'

describe('wireframe-ui registry components', () => {
  it('renders Text with emphasis overriding default color and valid responsive classes', () => {
    const { container } = render(
      <Text
        emphasis="subtle"
        responsive={{ base: { size: 'sm' }, md: { size: 'lg', width: 'xl' } }}
        hideOn={['lg']}
      />
    )
    const span = container.querySelector('[data-slot="text"]')
    expect(span).toBeInTheDocument()
    expect(span).toHaveAttribute('aria-hidden', 'true')
    expect(span).toHaveClass(
      'max-w-full',
      'bg-muted-foreground/5',
      'md:h-4',
      'md:w-64',
      'lg:hidden'
    )
    expect(span).not.toHaveClass('bg-muted-foreground/20')
  })

  it('renders Button with focus ring and destructive text-white', () => {
    render(<Button variant="destructive">Delete</Button>)
    const button = screen.getByRole('button', { name: 'Delete' })
    expect(button).toHaveClass('text-white', 'focus-visible:ring-[3px]')
  })

  it('allows hiding the icon in BadgeWireframe with icon={null}', () => {
    const { container } = render(<BadgeWireframe icon={null} />)
    expect(container.querySelector('svg')).toBeNull()

    const { container: withDefault } = render(<BadgeWireframe />)
    expect(withDefault.querySelector('svg')).toBeInTheDocument()

    render(<Badge variant="destructive">Alert</Badge>)
    expect(screen.getByText('Alert')).toHaveClass('text-white')
  })

  it('forwards heading attributes to the outer heading element', () => {
    render(<Heading level={2} id="section-title" aria-label="Section Title" />)
    const heading = screen.getByRole('heading', { level: 2, name: 'Section Title' })
    expect(heading).toHaveAttribute('id', 'section-title')
  })

  it('renders Card, Paragraph, ListGroup, Stack, Section, Empty, and Kbd', () => {
    const { container } = render(
      <Section variant="custom" spacing="relaxed">
        <Card wireframe="compact">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack direction="horizontal" spacing="sm">
              <Paragraph lines={2} />
              <ListGroup items={2} />
            </Stack>
          </CardContent>
        </Card>
        <Empty>
          <EmptyTitle>No items</EmptyTitle>
          <EmptyDescription>Create one to begin.</EmptyDescription>
        </Empty>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Section>
    )

    const section = container.querySelector('[data-slot="section"]')
    expect(section).toHaveClass('flex', 'flex-col', 'gap-12')

    const empty = container.querySelector('[data-slot="empty"]')
    expect(empty).toHaveClass('border', 'border-dashed')
  })

  it('preserves controlled onChange in wireframe Input and Textarea', () => {
    const handleInput = vi.fn()
    const handleTextarea = vi.fn()

    render(
      <>
        <Input variant="wireframe" aria-label="Wireframe input" onChange={handleInput} />
        <Textarea variant="wireframe" aria-label="Wireframe textarea" onChange={handleTextarea} />
      </>
    )

    const wfInput = screen.getByLabelText('Wireframe input')
    const wfTextarea = screen.getByLabelText('Wireframe textarea')
    expect(wfInput).toHaveAttribute('spellcheck', 'false')
    expect(wfTextarea).toHaveAttribute('spellcheck', 'false')

    fireEvent.change(wfInput, { target: { value: 'hello' } })
    fireEvent.change(wfTextarea, { target: { value: 'world' } })

    expect(handleInput).toHaveBeenCalledTimes(1)
    expect(handleTextarea).toHaveBeenCalledTimes(1)
  })

  it('supports indeterminate state on Checkbox and single default thumb on Slider', () => {
    const { container } = render(
      <>
        <Checkbox checked="indeterminate" aria-label="Select all" />
        <Slider aria-label="Volume" />
      </>
    )

    expect(screen.getByRole('checkbox', { name: 'Select all' })).toHaveAttribute(
      'data-state',
      'indeterminate'
    )
    expect(container.querySelectorAll('[data-slot="slider-thumb"]')).toHaveLength(1)
  })

  it('renders FieldError deduplicated messages and Media placeholder reset on src change', () => {
    const { rerender, container } = render(
      <>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <FieldError errors={[{ message: 'Required' }, { message: 'Required' }]} />
        </Field>
        <Media src="https://example.com/broken.png" alt="Broken" />
      </>
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Required')

    const img = screen.getByAltText('Broken')
    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()

    rerender(
      <>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <FieldError errors={[{ message: 'Required' }]} />
        </Field>
        <Media src="https://example.com/valid.png" alt="Valid" />
      </>
    )
    expect(screen.getByAltText('Valid')).toBeInTheDocument()
  })

  it('renders Accordion with accessible trigger', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Details</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const trigger = screen.getByRole('button', { name: 'Section 1' })
    expect(trigger).toHaveClass('focus-visible:ring-[3px]')
  })
})

describe('site components', () => {
  it('toggles theme safely when startViewTransition is unsupported', () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="dark">
        <AnimatedThemeToggler />
      </ThemeProvider>
    )

    const toggle = screen.getByRole('button', { name: 'Toggle theme' })
    expect(() => fireEvent.click(toggle)).not.toThrow()
  })

  it('renders InstallationCommand with pnpm command by default', () => {
    render(<InstallationCommand name="text" />)
    expect(
      screen.getByText(/shadcn@latest add https:\/\/wireframe-ui\.vercel\.app\/r\/text\.json/)
    ).toBeInTheDocument()
  })
})

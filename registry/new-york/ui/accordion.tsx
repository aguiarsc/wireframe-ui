'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'

import { cn } from '@/lib/utils'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

/**
 * Props for the Accordion component.
 * A vertically stacked set of interactive headings that each reveal a section of content.
 */
export type AccordionProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>

function Accordion(props: AccordionProps) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

/**
 * Props for the AccordionItem component.
 * Individual collapsible section within an Accordion.
 */
export type AccordionItemProps = React.ComponentProps<typeof AccordionPrimitive.Item>

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('bg-card mb-2 rounded-lg border', className)}
      {...props}
    />
  )
}

/**
 * Props for the AccordionTrigger component.
 * Button that toggles the accordion item's expanded state.
 */
export type AccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger>

function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-center gap-3 rounded-lg px-4 py-4 text-left text-sm font-medium outline-hidden transition-all focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>div>svg]:rotate-180',
          className
        )}
        {...props}
      >
        <div className="flex size-4 shrink-0 items-center justify-center">
          <ChevronDownIcon
            aria-hidden="true"
            className="text-muted-foreground size-4 transition-transform duration-200"
          />
        </div>
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/**
 * Props for the AccordionContent component.
 * Collapsible content area of an accordion item.
 */
export type AccordionContentProps = React.ComponentProps<typeof AccordionPrimitive.Content>

function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...props}
    >
      <div className={cn('px-4 pt-0 pb-4 pl-12', className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

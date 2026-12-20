import * as React from 'react'

import { Text, type TextProps } from '@/registry/new-york/ui/text'
import { cn } from '@/lib/utils'

/**
 * Props for the Heading component.
 * Renders a Text component sized appropriately for heading levels.
 */
export interface HeadingProps
  extends
    Omit<React.ComponentProps<'h1'>, 'color'>,
    Pick<TextProps, 'color' | 'animate' | 'emphasis' | 'truncate' | 'responsive' | 'hideOn'> {
  /**
   * Semantic heading level (affects size and width)
   * @default 1
   */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /**
   * HTML element to render (overrides semantic level)
   * @default `h${level}`
   */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div'
}

const HEADING_SIZE_MAP = {
  1: 'xl',
  2: 'lg',
  3: 'lg',
  4: 'base',
  5: 'sm',
  6: 'sm',
} as const

const HEADING_WIDTH_MAP = {
  1: 'lg',
  2: 'lg',
  3: 'md',
  4: 'md',
  5: 'sm',
  6: 'sm',
} as const

function Heading({
  level = 1,
  as,
  color,
  animate,
  emphasis,
  truncate,
  responsive,
  hideOn,
  className,
  ...props
}: HeadingProps) {
  const Component = (as || `h${level}`) as React.ElementType

  return (
    <Component data-slot="heading" className={cn(className)} {...props}>
      <Text
        size={HEADING_SIZE_MAP[level]}
        width={HEADING_WIDTH_MAP[level]}
        color={color}
        animate={animate}
        emphasis={emphasis}
        truncate={truncate}
        responsive={responsive}
        hideOn={hideOn}
      />
    </Component>
  )
}

export { Heading }

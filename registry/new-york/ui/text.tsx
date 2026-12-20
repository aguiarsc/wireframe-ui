import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { getResponsiveClasses, getHideOnClasses } from '@/registry/new-york/lib/wireframe-utils'
import type {
  WireframeAnimation,
  WireframeEmphasis,
  ResponsiveProps,
} from '@/registry/new-york/lib/wireframe-types'

const textVariants = cva('rounded-full inline-block align-middle max-w-full', {
  variants: {
    size: {
      xs: 'h-2',
      sm: 'h-3',
      base: 'h-3.5',
      lg: 'h-4',
      xl: 'h-5',
    },
    width: {
      xs: 'w-16',
      sm: 'w-24',
      md: 'w-32',
      lg: 'w-48',
      xl: 'w-64',
      full: 'w-full',
    },
    color: {
      default: 'bg-muted-foreground/20',
      muted: 'bg-muted-foreground/10',
      subtle: 'bg-muted-foreground/15',
      primary: 'bg-primary/20',
      secondary: 'bg-secondary/30',
      accent: 'bg-accent/50',
    },
    animate: {
      none: '',
      pulse: 'animate-pulse motion-reduce:animate-none',
      shimmer: 'wireframe-animate-shimmer',
      typing: 'wireframe-animate-typing',
    },
    emphasis: {
      primary: 'bg-muted-foreground/20',
      secondary: 'bg-muted-foreground/15',
      tertiary: 'bg-muted-foreground/10',
      subtle: 'bg-muted-foreground/5',
    },
    truncate: {
      true: 'w-full!',
      false: '',
    },
  },
  compoundVariants: [
    { truncate: true, width: 'xs', class: 'max-w-16' },
    { truncate: true, width: 'sm', class: 'max-w-24' },
    { truncate: true, width: 'md', class: 'max-w-32' },
    { truncate: true, width: 'lg', class: 'max-w-48' },
    { truncate: true, width: 'xl', class: 'max-w-64' },
    { truncate: true, width: 'full', class: 'max-w-full' },
  ],
  defaultVariants: {
    size: 'base',
    width: 'md',
    color: 'default',
    animate: 'none',
    truncate: false,
  },
})

/**
 * Props for the Text component - the foundation of all wireframe components.
 * Renders a skeleton text placeholder as an animated line.
 */
export interface TextProps
  extends
    Omit<React.ComponentProps<'span'>, 'color'>,
    Omit<VariantProps<typeof textVariants>, 'animate' | 'emphasis'> {
  /**
   * Height of the text line
   * @default 'base'
   */
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl'
  /**
   * Width of the text line
   * @default 'md'
   */
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /**
   * Color variant of the text line
   * @default 'default'
   */
  color?: 'default' | 'muted' | 'subtle' | 'primary' | 'secondary' | 'accent'
  /**
   * Whether to truncate the text with max-width
   * @default false
   */
  truncate?: boolean
  /**
   * Animation variant for the text line
   * @default 'none'
   */
  animate?: WireframeAnimation
  /**
   * Visual emphasis level (overrides color when set)
   */
  emphasis?: WireframeEmphasis
  /**
   * Responsive size and width values for different breakpoints
   * @example
   * ```tsx
   * <Text responsive={{ base: { size: 'sm' }, md: { size: 'lg' } }} />
   * ```
   */
  responsive?: ResponsiveProps<{
    size?: NonNullable<VariantProps<typeof textVariants>['size']>
    width?: NonNullable<VariantProps<typeof textVariants>['width']>
  }>
  /**
   * Breakpoints where the text should be hidden
   * @example ['sm', 'md'] - hides on small and medium screens
   */
  hideOn?: ('sm' | 'md' | 'lg' | 'xl')[]
}

function Text({
  className,
  size,
  width,
  color,
  animate,
  emphasis,
  truncate,
  responsive,
  hideOn,
  ...props
}: TextProps) {
  // Pass null (not undefined) to suppress CVA defaultVariants.color when emphasis is set
  const finalColor = emphasis ? null : color

  const responsiveClasses = getResponsiveClasses(responsive)
  const hideOnClasses = getHideOnClasses(hideOn)

  return (
    <span
      data-slot="text"
      aria-hidden="true"
      className={cn(
        textVariants({
          size,
          width,
          color: finalColor,
          animate,
          emphasis,
          truncate,
        }),
        responsiveClasses,
        hideOnClasses,
        className
      )}
      {...props}
    />
  )
}

function TextHeading(props: Omit<TextProps, 'size' | 'width'>) {
  return <Text size="xl" width="lg" {...props} />
}

function TextParagraph(props: Omit<TextProps, 'size' | 'width'>) {
  return <Text size="base" width="full" {...props} />
}

function TextCaption(props: Omit<TextProps, 'size' | 'color'>) {
  return <Text size="sm" color="muted" {...props} />
}

function TextLabel(props: Omit<TextProps, 'size' | 'width'>) {
  return <Text size="sm" width="sm" {...props} />
}

export { Text, TextHeading, TextParagraph, TextCaption, TextLabel, textVariants }

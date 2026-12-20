import * as React from 'react'

import { cn } from '@/lib/utils'
import { Text, type TextProps } from '@/registry/new-york/ui/text'

/**
 * Props for the Paragraph component.
 * Renders multiple Text lines to simulate paragraph content.
 */
export interface ParagraphProps extends Omit<React.ComponentProps<'div'>, 'color'> {
  /**
   * Number of text lines to render
   * @default 3
   */
  lines?: number
  /**
   * Width of the last line (typically shorter than full width)
   * @default 'lg'
   */
  lastLineWidth?: TextProps['width']
  /**
   * Height of each text line
   * @default 'base'
   */
  size?: TextProps['size']
  /**
   * Color variant for all lines
   */
  color?: TextProps['color']
  /**
   * Visual emphasis level for all lines
   */
  emphasis?: TextProps['emphasis']
  /**
   * Vertical spacing between lines
   * @default 'normal'
   */
  spacing?: 'tight' | 'normal' | 'relaxed'
}

function Paragraph({
  lines = 3,
  lastLineWidth = 'lg',
  size = 'base',
  color,
  emphasis,
  spacing = 'normal',
  className,
  ...props
}: ParagraphProps) {
  const spacingMap = {
    tight: 'gap-1',
    normal: 'gap-2',
    relaxed: 'gap-3',
  }

  return (
    <div
      data-slot="paragraph"
      className={cn('flex flex-col', spacingMap[spacing], className)}
      {...props}
    >
      {Array.from({ length: lines }).map((_, i) => (
        <Text
          key={i}
          size={size}
          width={i === lines - 1 ? lastLineWidth : 'full'}
          color={color}
          emphasis={emphasis}
        />
      ))}
    </div>
  )
}

export { Paragraph }

/**
 * Wireframe Type Definitions
 *
 * TypeScript type definitions used across the wireframe-ui component library.
 */

export type WireframeSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl'
export type WireframeWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
export type WireframeColor = 'default' | 'muted' | 'subtle' | 'primary' | 'secondary' | 'accent'
export type WireframeAnimation = 'none' | 'pulse' | 'shimmer' | 'typing'
export type WireframeEmphasis = 'primary' | 'secondary' | 'tertiary' | 'subtle'
export type WireframeSpacing = 'tight' | 'normal' | 'relaxed'
export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl'

/**
 * Responsive props interface for breakpoint-based styling.
 *
 * @example
 * ```tsx
 * <Text responsive={{ base: { size: 'sm' }, md: { size: 'lg' } }} />
 * ```
 */
export interface ResponsiveProps<T extends Record<string, unknown>> {
  base?: Partial<T>
  sm?: Partial<T>
  md?: Partial<T>
  lg?: Partial<T>
  xl?: Partial<T>
}

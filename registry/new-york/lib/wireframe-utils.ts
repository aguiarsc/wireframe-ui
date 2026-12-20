import type {
  Breakpoint,
  ResponsiveProps,
  WireframeSize,
  WireframeWidth,
} from '@/registry/new-york/lib/wireframe-types'

/**
 * Static Tailwind class lookup tables so Tailwind v4's content scanner
 * detects every responsive utility class at build time without purging.
 */
const RESPONSIVE_SIZE_CLASSES: Record<Breakpoint, Record<WireframeSize, string>> = {
  base: {
    xs: 'h-2',
    sm: 'h-3',
    base: 'h-3.5',
    lg: 'h-4',
    xl: 'h-5',
  },
  sm: {
    xs: 'sm:h-2',
    sm: 'sm:h-3',
    base: 'sm:h-3.5',
    lg: 'sm:h-4',
    xl: 'sm:h-5',
  },
  md: {
    xs: 'md:h-2',
    sm: 'md:h-3',
    base: 'md:h-3.5',
    lg: 'md:h-4',
    xl: 'md:h-5',
  },
  lg: {
    xs: 'lg:h-2',
    sm: 'lg:h-3',
    base: 'lg:h-3.5',
    lg: 'lg:h-4',
    xl: 'lg:h-5',
  },
  xl: {
    xs: 'xl:h-2',
    sm: 'xl:h-3',
    base: 'xl:h-3.5',
    lg: 'xl:h-4',
    xl: 'xl:h-5',
  },
}

const RESPONSIVE_WIDTH_CLASSES: Record<Breakpoint, Record<WireframeWidth, string>> = {
  base: {
    xs: 'w-16',
    sm: 'w-24',
    md: 'w-32',
    lg: 'w-48',
    xl: 'w-64',
    full: 'w-full',
  },
  sm: {
    xs: 'sm:w-16',
    sm: 'sm:w-24',
    md: 'sm:w-32',
    lg: 'sm:w-48',
    xl: 'sm:w-64',
    full: 'sm:w-full',
  },
  md: {
    xs: 'md:w-16',
    sm: 'md:w-24',
    md: 'md:w-32',
    lg: 'md:w-48',
    xl: 'md:w-64',
    full: 'md:w-full',
  },
  lg: {
    xs: 'lg:w-16',
    sm: 'lg:w-24',
    md: 'lg:w-32',
    lg: 'lg:w-48',
    xl: 'lg:w-64',
    full: 'lg:w-full',
  },
  xl: {
    xs: 'xl:w-16',
    sm: 'xl:w-24',
    md: 'xl:w-32',
    lg: 'xl:w-48',
    xl: 'xl:w-64',
    full: 'xl:w-full',
  },
}

const HIDE_ON_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'sm:hidden',
  md: 'md:hidden',
  lg: 'lg:hidden',
  xl: 'xl:hidden',
}

export type WireframeResponsiveConfig = {
  size?: WireframeSize
  width?: WireframeWidth
}

const BREAKPOINTS: readonly Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl']

/**
 * Generates statically-scannable responsive Tailwind classes for wireframe size and width props.
 */
export function getResponsiveClasses(
  responsive: ResponsiveProps<WireframeResponsiveConfig> | undefined
): string {
  if (!responsive) return ''

  const classes: string[] = []

  for (const breakpoint of BREAKPOINTS) {
    const config = responsive[breakpoint]
    if (!config) continue

    if (config.size) {
      const cls = RESPONSIVE_SIZE_CLASSES[breakpoint][config.size]
      if (cls) classes.push(cls)
    }
    if (config.width) {
      const cls = RESPONSIVE_WIDTH_CLASSES[breakpoint][config.width]
      if (cls) classes.push(cls)
    }
  }

  return classes.join(' ')
}

/**
 * Generates statically-scannable CSS classes to hide elements at specific breakpoints.
 */
export function getHideOnClasses(
  hideOn: ReadonlyArray<'sm' | 'md' | 'lg' | 'xl'> | undefined
): string {
  if (!hideOn || hideOn.length === 0) return ''

  return hideOn
    .map((breakpoint) => HIDE_ON_CLASSES[breakpoint])
    .filter(Boolean)
    .join(' ')
}

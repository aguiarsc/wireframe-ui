import { describe, expect, it } from 'vitest'
import { getHideOnClasses, getResponsiveClasses } from '@/registry/new-york/lib/wireframe-utils'

describe('wireframe-utils', () => {
  it('generates valid Tailwind height and width classes for responsive props', () => {
    const classes = getResponsiveClasses({
      base: { size: 'sm', width: 'sm' },
      md: { size: 'lg', width: 'xl' },
      xl: { width: 'full' },
    })

    expect(classes.split(' ')).toEqual(['h-3', 'w-24', 'md:h-4', 'md:w-64', 'xl:w-full'])
  })

  it('returns empty string when responsive is undefined', () => {
    expect(getResponsiveClasses(undefined)).toBe('')
  })

  it('generates static hideOn breakpoint classes', () => {
    expect(getHideOnClasses(['sm', 'lg'])).toBe('sm:hidden lg:hidden')
    expect(getHideOnClasses([])).toBe('')
    expect(getHideOnClasses(undefined)).toBe('')
  })
})

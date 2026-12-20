'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Bars3Icon } from '@heroicons/react/24/outline'

/**
 * Default maximum length for skeleton input text
 */
const DEFAULT_SKELETON_MAX_LENGTH = 20

/**
 * Width calculation thresholds for skeleton input
 */
const WIDTH_THRESHOLD_SMALL = 5
const WIDTH_THRESHOLD_MEDIUM = 10
const WIDTH_THRESHOLD_LARGE = 15

export interface InputProps extends React.ComponentProps<'input'> {
  /**
   * Visual variant of the input
   * @default 'default'
   */
  variant?: 'default' | 'wireframe'
  /**
   * Maximum character length for skeleton mode
   * @default 20
   */
  skeletonMaxLength?: number
  skeletonIcon?: React.ReactNode
}

function Input({
  className,
  type,
  variant = 'default',
  skeletonMaxLength = DEFAULT_SKELETON_MAX_LENGTH,
  skeletonIcon,
  value: controlledValue,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  maxLength,
  ...props
}: InputProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue !== undefined ? String(defaultValue) : ''
  )
  const [isFocused, setIsFocused] = React.useState(false)

  const isControlled = controlledValue !== undefined
  const currentValue = isControlled ? String(controlledValue) : uncontrolledValue
  const isSkeletonMode = variant === 'wireframe'

  const getSkeletonWidth = () => {
    if (currentValue.length === 0) return 'w-48'
    if (currentValue.length < WIDTH_THRESHOLD_SMALL) return 'w-16'
    if (currentValue.length < WIDTH_THRESHOLD_MEDIUM) return 'w-24'
    if (currentValue.length < WIDTH_THRESHOLD_LARGE) return 'w-32'
    return 'w-48'
  }

  const effectiveMaxLength = maxLength ?? skeletonMaxLength
  const showSkeleton = isSkeletonMode && !isFocused && currentValue.length === 0
  const showFocusedEmpty = isSkeletonMode && isFocused && currentValue.length === 0
  const showTypingSkeleton =
    isSkeletonMode && currentValue.length > 0 && currentValue.length <= effectiveMaxLength

  if (isSkeletonMode) {
    return (
      <div className="relative w-full">
        <input
          type={type}
          data-slot="input"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          className={cn(
            'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-hidden transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
            'text-transparent caret-transparent',
            skeletonIcon ? 'pl-10' : '',
            className
          )}
          {...props}
          value={currentValue}
          maxLength={effectiveMaxLength}
          onChange={(e) => {
            const nextValue = e.target.value.slice(0, effectiveMaxLength)
            if (!isControlled) {
              setUncontrolledValue(nextValue)
            }
            onChange?.(e)
          }}
          onFocus={(e) => {
            setIsFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            onBlur?.(e)
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center gap-2 px-3"
        >
          <div className="shrink-0">
            {skeletonIcon || <Bars3Icon className="text-muted-foreground size-4" />}
          </div>
          {showSkeleton && <span className="wireframe-line h-3.5 w-48 max-w-full" />}
          {showFocusedEmpty && (
            <span className="bg-muted-foreground/50 h-4 w-0.5 animate-pulse motion-reduce:animate-none" />
          )}
          {showTypingSkeleton && (
            <span
              className={cn('wireframe-line h-3.5 transition-all duration-200', getSkeletonWidth())}
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-hidden transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
        className
      )}
      value={controlledValue}
      defaultValue={defaultValue}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      maxLength={maxLength}
      {...props}
    />
  )
}

export { Input }

import { codeToHtml } from 'shiki'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  code: string
  lang?: string
  className?: string
}

export async function CodeBlock({ code, lang = 'bash', className }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    themes: {
      light: 'github-light',
      dark: 'catppuccin-macchiato',
    },
    defaultColor: false,
  })

  return (
    <div className={cn('bg-muted/50 w-full min-w-0 overflow-hidden rounded-lg border', className)}>
      <div
        className="w-full min-w-0 text-xs [&_pre]:m-0 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:bg-transparent! [&_pre]:p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

export async function InlineCode({ code, lang = 'tsx' }: { code: string; lang?: string }) {
  const html = await codeToHtml(code, {
    lang,
    themes: {
      light: 'github-light',
      dark: 'catppuccin-macchiato',
    },
    defaultColor: false,
  })

  return (
    <div
      className="text-[10px] sm:text-sm [&_code]:bg-transparent! [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

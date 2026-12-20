import * as fs from 'fs'
import * as path from 'path'

const PUBLIC_R_DIR = path.join(process.cwd(), 'public/r')
const ROOT_REGISTRY_PATH = path.join(process.cwd(), 'registry.json')

interface RegistryFileItem {
  path?: string
  content?: string
  type?: string
  target?: string
}

interface RegistryEntry {
  name?: string
  homepage?: string
  registryDependencies?: string[]
  files?: RegistryFileItem[]
  items?: RegistryEntry[]
  [key: string]: unknown
}

function getBaseUrl(): string {
  const rootRegistry = JSON.parse(fs.readFileSync(ROOT_REGISTRY_PATH, 'utf-8')) as RegistryEntry
  const homepage = (rootRegistry.homepage ?? 'https://wireframe-ui.vercel.app').replace(/\/$/, '')
  return `${homepage}/r`
}

function rewriteDeps(deps: string[], baseUrl: string): string[] {
  return deps.map((dep) => {
    if (dep.startsWith('http://') || dep.startsWith('https://')) {
      return dep
    }
    return `${baseUrl}/${dep}.json`
  })
}

function normalizeFiles(files: RegistryFileItem[] | undefined): boolean {
  if (!files) return false
  let changed = false
  for (const file of files) {
    if (typeof file.content === 'string' && file.content.includes('\r\n')) {
      file.content = file.content.replace(/\r\n/g, '\n')
      changed = true
    }
  }
  return changed
}

function fixRegistryUrls() {
  const baseUrl = getBaseUrl()
  console.log(`🔧 Normalizing built registry JSONs (${baseUrl})...\n`)

  const files = fs.readdirSync(PUBLIC_R_DIR).filter((f) => f.endsWith('.json'))
  let fixedCount = 0

  for (const file of files) {
    const filePath = path.join(PUBLIC_R_DIR, file)
    const content = fs.readFileSync(filePath, 'utf-8')
    const data = JSON.parse(content) as RegistryEntry
    let modified = false

    if (data.registryDependencies && data.registryDependencies.length > 0) {
      data.registryDependencies = rewriteDeps(data.registryDependencies, baseUrl)
      modified = true
    }

    if (Array.isArray(data.items)) {
      for (const item of data.items) {
        if (item.registryDependencies && item.registryDependencies.length > 0) {
          item.registryDependencies = rewriteDeps(item.registryDependencies, baseUrl)
          modified = true
        }
        if (normalizeFiles(item.files)) {
          modified = true
        }
      }
    }

    if (normalizeFiles(data.files)) {
      modified = true
    }

    if (modified) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf-8')
      fixedCount++
    }
  }

  console.log(`✨ Normalized ${fixedCount} registry JSON files`)
}

fixRegistryUrls()

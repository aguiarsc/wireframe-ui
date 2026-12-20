// pnpm validate:registry
// pnpm validate

import * as fs from 'fs'
import * as path from 'path'

interface RegistryFile {
  path: string
  type: string
  target?: string
}

interface RegistryItem {
  name: string
  type: string
  title: string
  description: string
  dependencies: string[]
  registryDependencies: string[]
  files: RegistryFile[]
}

interface Registry {
  $schema?: string
  name: string
  homepage?: string
  items: RegistryItem[]
}

interface PackageJson {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}

interface ValidationIssue {
  severity: 'critical' | 'warning' | 'info'
  category: string
  component: string
  message: string
  file?: string
  suggestion?: string
}

const PEER_DEPENDENCIES = ['react', 'react-dom', 'next']
const INTERNAL_ALIASES = ['@/components', '@/lib', '@/utils', '@/ui', '@/hooks', '@/registry']

class RegistryValidator {
  private registry: Registry
  private packageJson: PackageJson
  private issues: ValidationIssue[] = []
  private componentNames: Set<string> = new Set()

  constructor() {
    this.registry = this.loadRegistry()
    this.packageJson = this.loadPackageJson()
    this.componentNames = new Set(this.registry.items.map((item) => item.name))
  }

  private loadRegistry(): Registry {
    const registryPath = path.join(process.cwd(), 'registry.json')
    try {
      return JSON.parse(fs.readFileSync(registryPath, 'utf-8')) as Registry
    } catch (error) {
      console.error('❌ Failed to load registry.json:', error)
      process.exit(1)
    }
  }

  private loadPackageJson(): PackageJson {
    const packagePath = path.join(process.cwd(), 'package.json')
    try {
      return JSON.parse(fs.readFileSync(packagePath, 'utf-8')) as PackageJson
    } catch (error) {
      console.error('❌ Failed to load package.json:', error)
      process.exit(1)
    }
  }

  private addIssue(issue: ValidationIssue): void {
    this.issues.push(issue)
  }

  private extractAllImportSpecifiers(filePath: string): string[] {
    const content = fs.readFileSync(filePath, 'utf-8')
    const specifiers: string[] = []
    const importRegex =
      /import\s+(?:type\s+)?(?:[\w$]+(?:\s*,\s*)?)?(?:\{[^}]*\}|\*\s+as\s+\w+)?\s+from\s+['"]([^'"]+)['"]/g
    let match: RegExpExecArray | null

    while ((match = importRegex.exec(content)) !== null) {
      specifiers.push(match[1])
    }

    return specifiers
  }

  private extractExternalImports(filePath: string): string[] {
    const imports = new Set<string>()

    for (const importPath of this.extractAllImportSpecifiers(filePath)) {
      if (
        importPath.startsWith('.') ||
        INTERNAL_ALIASES.some((alias) => importPath.startsWith(alias))
      ) {
        continue
      }

      const packageName = importPath.startsWith('@')
        ? importPath.split('/').slice(0, 2).join('/')
        : importPath.split('/')[0]

      if (!PEER_DEPENDENCIES.includes(packageName)) {
        imports.add(packageName)
      }
    }

    return Array.from(imports).sort()
  }

  private extractInternalRegistryImports(filePath: string): string[] {
    const internalDeps = new Set<string>()

    for (const importPath of this.extractAllImportSpecifiers(filePath)) {
      const registryMatch = importPath.match(/^@\/registry\/new-york\/(?:ui|lib|blocks)\/([^/]+)$/)
      if (registryMatch) {
        internalDeps.add(registryMatch[1])
        continue
      }

      const hookMatch = importPath.match(/^@\/hooks\/([^/]+)$/)
      if (hookMatch) {
        internalDeps.add(hookMatch[1])
      }
    }

    return Array.from(internalDeps).sort()
  }

  validateSchema(): void {
    if (!this.registry.name) {
      this.addIssue({
        severity: 'critical',
        category: 'Schema',
        component: 'registry',
        message: 'Registry is missing required "name" field',
        suggestion: 'Add a "name" field to registry.json',
      })
    }

    if (!this.registry.items || !Array.isArray(this.registry.items)) {
      this.addIssue({
        severity: 'critical',
        category: 'Schema',
        component: 'registry',
        message: 'Registry is missing required "items" array',
        suggestion: 'Add an "items" array to registry.json',
      })
      return
    }

    this.registry.items.forEach((item, index) => {
      if (!item.name) {
        this.addIssue({
          severity: 'critical',
          category: 'Schema',
          component: `item[${index}]`,
          message: 'Registry item is missing required "name" field',
        })
      }

      if (!item.type) {
        this.addIssue({
          severity: 'warning',
          category: 'Schema',
          component: item.name || `item[${index}]`,
          message: 'Registry item is missing "type" field',
        })
      }

      if (!item.files || !Array.isArray(item.files) || item.files.length === 0) {
        this.addIssue({
          severity: 'critical',
          category: 'Schema',
          component: item.name || `item[${index}]`,
          message: 'Registry item is missing "files" array or it is empty',
        })
      }

      if (!Array.isArray(item.dependencies)) {
        this.addIssue({
          severity: 'warning',
          category: 'Schema',
          component: item.name || `item[${index}]`,
          message: 'Registry item is missing "dependencies" array',
        })
      }

      if (!Array.isArray(item.registryDependencies)) {
        this.addIssue({
          severity: 'warning',
          category: 'Schema',
          component: item.name || `item[${index}]`,
          message: 'Registry item is missing "registryDependencies" array',
        })
      }
    })
  }

  validateFilePaths(): void {
    this.registry.items.forEach((item) => {
      item.files?.forEach((file) => {
        const filePath = path.join(process.cwd(), file.path)
        if (!fs.existsSync(filePath)) {
          this.addIssue({
            severity: 'critical',
            category: 'File Path',
            component: item.name,
            message: `File does not exist: ${file.path}`,
            file: file.path,
            suggestion: 'Create the file or update the path in registry.json',
          })
        }
      })
    })
  }

  validateRegistryDependencies(): void {
    this.registry.items.forEach((item) => {
      const declared = item.registryDependencies || []

      declared.forEach((dep) => {
        if (!this.componentNames.has(dep)) {
          this.addIssue({
            severity: 'critical',
            category: 'Registry Dependency',
            component: item.name,
            message: `Registry dependency "${dep}" does not exist in registry`,
            suggestion: `Remove "${dep}" from registryDependencies or add it to the registry`,
          })
        }
      })

      const importedInternal = new Set<string>()
      item.files?.forEach((file) => {
        const filePath = path.join(process.cwd(), file.path)
        if (!fs.existsSync(filePath)) return
        this.extractInternalRegistryImports(filePath).forEach((dep) => importedInternal.add(dep))
      })

      importedInternal.forEach((dep) => {
        if (dep !== item.name && !declared.includes(dep)) {
          this.addIssue({
            severity: 'critical',
            category: 'Missing Registry Dependency',
            component: item.name,
            message: `Component imports internal registry item "${dep}" but it is not declared in registryDependencies`,
            suggestion: `Add "${dep}" to registryDependencies in registry.json`,
          })
        }
      })
    })
  }

  validateDependencies(): void {
    const allPackageDeps = {
      ...this.packageJson.dependencies,
      ...this.packageJson.devDependencies,
    }

    this.registry.items.forEach((item) => {
      if (!item.files) return

      const allActualImports = new Set<string>()
      item.files.forEach((file) => {
        const filePath = path.join(process.cwd(), file.path)
        if (!fs.existsSync(filePath)) return
        this.extractExternalImports(filePath).forEach((imp) => allActualImports.add(imp))
      })

      const actualImports = Array.from(allActualImports).sort()
      const declaredDeps = item.dependencies || []

      actualImports
        .filter((imp) => !declaredDeps.includes(imp))
        .forEach((dep) => {
          this.addIssue({
            severity: 'critical',
            category: 'Missing Dependency',
            component: item.name,
            message: `Component imports "${dep}" but it is not declared in dependencies`,
            suggestion: `Add "${dep}" to the dependencies array in registry.json`,
          })
        })

      declaredDeps
        .filter((dep) => !actualImports.includes(dep))
        .forEach((dep) => {
          this.addIssue({
            severity: 'warning',
            category: 'Unused Dependency',
            component: item.name,
            message: `Component declares "${dep}" but does not import it in any file`,
            suggestion: `Remove "${dep}" from the dependencies array or use it in the component`,
          })
        })

      actualImports.forEach((dep) => {
        if (!allPackageDeps[dep]) {
          this.addIssue({
            severity: 'critical',
            category: 'Package Missing',
            component: item.name,
            message: `Component imports "${dep}" but it is not in package.json`,
            suggestion: `Add "${dep}" to package.json dependencies`,
          })
        }
      })
    })
  }

  validateMetadata(): void {
    this.registry.items.forEach((item) => {
      if (!item.title || item.title.trim() === '') {
        this.addIssue({
          severity: 'warning',
          category: 'Metadata',
          component: item.name,
          message: 'Component is missing a title',
        })
      }

      if (!item.description || item.description.trim() === '') {
        this.addIssue({
          severity: 'warning',
          category: 'Metadata',
          component: item.name,
          message: 'Component is missing a description',
        })
      } else if (item.description.length < 20) {
        this.addIssue({
          severity: 'info',
          category: 'Metadata',
          component: item.name,
          message: 'Component description is very short',
        })
      }
    })
  }

  validateTypeDirectoryMapping(): void {
    const typeToDirectory: Record<string, string> = {
      'registry:ui': 'registry/new-york/ui',
      'registry:block': 'registry/new-york/blocks',
      'registry:lib': 'registry/new-york/lib',
      'registry:hook': 'hooks',
    }

    this.registry.items.forEach((item) => {
      if (!item.type || !item.files) return

      const expectedDirectory = typeToDirectory[item.type]
      if (!expectedDirectory) {
        this.addIssue({
          severity: 'warning',
          category: 'Type Mapping',
          component: item.name,
          message: `Unknown component type "${item.type}"`,
          suggestion: 'Use one of: registry:ui, registry:block, registry:lib, registry:hook',
        })
        return
      }

      item.files.forEach((file) => {
        if (file.target) return

        if (!file.path.startsWith(expectedDirectory)) {
          this.addIssue({
            severity: 'critical',
            category: 'Type Mapping',
            component: item.name,
            message: `File path "${file.path}" does not match type "${item.type}"`,
            file: file.path,
            suggestion: `Files with type "${item.type}" should be in "${expectedDirectory}/"`,
          })
        }
      })
    })
  }

  validateUniqueComponentNames(): void {
    const nameToTypes: Record<string, string[]> = {}

    this.registry.items.forEach((item) => {
      if (!nameToTypes[item.name]) {
        nameToTypes[item.name] = []
      }
      nameToTypes[item.name].push(item.type || 'unknown')
    })

    Object.entries(nameToTypes).forEach(([name, types]) => {
      if (types.length > 1) {
        this.addIssue({
          severity: 'critical',
          category: 'Duplicate Name',
          component: name,
          message: `Component name "${name}" is duplicated: ${types.join(', ')}`,
        })
      }
    })
  }

  validate(): void {
    console.log('🔍 Validating registry...\n')

    this.validateSchema()
    this.validateFilePaths()
    this.validateRegistryDependencies()
    this.validateDependencies()
    this.validateMetadata()
    this.validateTypeDirectoryMapping()
    this.validateUniqueComponentNames()
  }

  generateConsoleReport(): void {
    const critical = this.issues.filter((i) => i.severity === 'critical')
    const warnings = this.issues.filter((i) => i.severity === 'warning')
    const info = this.issues.filter((i) => i.severity === 'info')

    console.log('='.repeat(80))
    console.log('📊 VALIDATION SUMMARY')
    console.log('='.repeat(80))
    console.log(`🔴 Critical Issues: ${critical.length}`)
    console.log(`🟡 Warnings: ${warnings.length}`)
    console.log(`🔵 Info: ${info.length}`)
    console.log(`📦 Total Components: ${this.registry.items.length}`)
    console.log('='.repeat(80))

    if (this.issues.length === 0) {
      console.log('\n✅ No issues found! Registry is valid.\n')
      return
    }

    const printIssues = (title: string, issues: ValidationIssue[], emoji: string) => {
      if (issues.length === 0) return

      console.log(`\n${emoji} ${title.toUpperCase()}\n`)

      issues.forEach((issue, index) => {
        console.log(`${index + 1}. [${issue.category}] ${issue.component}`)
        console.log(`   ${issue.message}`)
        if (issue.file) {
          console.log(`   File: ${issue.file}`)
        }
        if (issue.suggestion) {
          console.log(`   💡 ${issue.suggestion}`)
        }
        console.log()
      })
    }

    printIssues('Critical Issues', critical, '🔴')
    printIssues('Warnings', warnings, '🟡')
    printIssues('Info', info, '🔵')
  }

  hasCriticalIssues(): boolean {
    return this.issues.some((i) => i.severity === 'critical')
  }
}

const validator = new RegistryValidator()
validator.validate()
validator.generateConsoleReport()
process.exit(validator.hasCriticalIssues() ? 1 : 0)

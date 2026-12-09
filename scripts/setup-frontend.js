import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const assets = [
  ['node_modules/@imarc/pronto/resources/styles', 'resources/styles'],
  ['node_modules/@imarc/pronto/resources/js/composables', 'resources/js/composables'],
  ['node_modules/@imarc/pronto/resources/js/directives', 'resources/js/directives'],
  ['node_modules/@imarc/pronto/public/main-icons-sprite.svg', 'web/main-icons-sprite.svg'],
]

for (const [source, destination] of assets) {
  if (!existsSync(destination)) {
    mkdirSync(dirname(destination), { recursive: true })
    cpSync(source, destination, { recursive: true })
    console.log(`Initialized ${destination} from Pronto`)
  }
}

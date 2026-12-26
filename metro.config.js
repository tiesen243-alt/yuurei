import { getDefaultConfig } from 'expo/metro-config'
import { withUniwindConfig } from 'uniwind/metro'

const config = getDefaultConfig(__dirname)

config.resolver.blockList = [/\.conform.*$/u]

export default withUniwindConfig(config, {
  cssEntryFile: './src/globals.css',
  dtsFile: './src/uniwind-types.d.ts',
})

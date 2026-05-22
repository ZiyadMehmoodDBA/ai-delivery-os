import type { Config } from 'tailwindcss'
import designSystem from '@ai-delivery/design-system/tailwind'

const config: Config = {
  presets: [designSystem as Config],
  content: [
    './src/**/*.{ts,tsx}',
  ],
}

export default config

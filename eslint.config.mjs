import next from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'

const config = [
  ...next,
  ...ts,
  // Images are pre-optimised WebP with explicit width/height/srcset carried over from the approved design.
  { rules: { '@next/next/no-img-element': 'off' } },
  { ignores: ['.next/**', '.next-review/**', 'node_modules/**', 'test-results/**', 'playwright-report/**', 'next-env.d.ts'] },
]
export default config

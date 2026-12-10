import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'lib',
  minify: true,
  sideEffects: false,
  // Remove this block to enable strict export validation
  tsdoc: {
    rules: {
      'ae-forgotten-export': 'off',
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})

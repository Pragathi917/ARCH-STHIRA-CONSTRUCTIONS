import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'efxa9kpq',
    dataset: 'production'
  },
  studioHost: 'arch-sthira',
  deployment: {
    appId: 'um84adhmwq2ow3b12b62y0sx',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})

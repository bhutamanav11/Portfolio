import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { project, paper, achievement, post } from './schemaTypes'

export default defineConfig({
  name: 'manav-portfolio',
  title: 'Manav Bhuta — Portfolio CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: [project, paper, achievement, post] },
})

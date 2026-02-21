import { type SchemaTypeDefinition } from 'sanity'

import { siteSettings } from './schemas/siteSettings'
import { features } from './schemas/features'
import { howItWorksSteps } from './schemas/howItWorksSteps'
import { careerCategories } from './schemas/careerCategories'
import { sectors } from './schemas/sectors'
import { roles } from './schemas/roles'
import { roadmapTemplates } from './schemas/roadmapTemplates'
import { learningResources } from './schemas/learningResources'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    features,
    howItWorksSteps,
    careerCategories,
    sectors,
    roles,
    roadmapTemplates,
    learningResources,
  ],
}

import { groq } from 'next-sanity'
import { client } from './sanityClient'

export async function getSiteSettings() {
  return client.fetch(groq`*[_type == "siteSettings"][0]{
    ...,
    heroSection {
      ...,
      heroFloatingCards[]
    },
    navigationSection {
      ...,
      navbarLinks[]
    },
    footerSection {
      ...,
      footerLinks[]
    }
  }`)
}

export async function getLandingPageData() {
  const features = await client.fetch(groq`*[_type == "features"]{
    _id,
    featureTitle,
    featureDescription,
    featureIcon,
    featureCardBackgroundImage
  }`)
  const howItWorksSteps = await client.fetch(groq`*[_type == "howItWorksSteps"] | order(stepOrder asc){
    _id,
    stepTitle,
    stepDescription,
    stepImage,
    stepOrder
  }`)
  const siteSettings = await getSiteSettings()
  return { siteSettings, features, howItWorksSteps }
}

export async function getCareerCategories() {
  return client.fetch(groq`*[_type == "careerCategories"]{
    _id,
    categoryTitle,
    categoryDescription,
    categoryImage,
    categoryCardBackgroundImage
  }`)
}

export async function getSectors() {
  return client.fetch(groq`*[_type == "sectors"]{
    _id,
    sectorTitle,
    sectorDescription,
    sectorImage,
    sectorCardBackgroundImage
  }`)
}

export async function getRoles(sector?: string) {
  if (sector) {
    return client.fetch(groq`*[_type == "roles" && sector == $sector]{
      _id,
      roleTitle,
      roleDescription,
      roleLevel,
      roleCardBackgroundImage,
      roleThumbnailImage,
      sector
    }`, { sector })
  }
  return client.fetch(groq`*[_type == "roles"]{
    _id,
    roleTitle,
    roleDescription,
    roleLevel,
    roleCardBackgroundImage,
    roleThumbnailImage,
    sector
  }`)
}

export async function getRoleById(roleId: string) {
  return client.fetch(groq`*[_type == "roles" && _id == $roleId][0]{
    ...,
    sector
  }`, { roleId })
}

export async function getRoadmapByRole(roleId: string) {
  return client.fetch(groq`*[_type == "roadmapTemplates" && role._ref == $roleId][0]`, { roleId })
}

export async function getResourcesByRole(roleId: string) {
  return client.fetch(groq`*[_type == "learningResources" && role._ref == $roleId][0]`, { roleId })
}

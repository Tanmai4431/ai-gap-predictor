export const roles = {
  name: 'roles',
  title: 'Roles',
  type: 'document',
  fields: [
    { name: 'roleTitle', title: 'Role Title', type: 'string' },
    { name: 'roleDescription', title: 'Role Description', type: 'text' },
    {
      name: 'sector',
      title: 'Sector',
      type: 'string',
      options: {
        list: [
          { title: 'IT Sector', value: 'IT' },
          { title: 'Non-IT Sector', value: 'NON_IT' },
        ],
      },
    },
    { name: 'roleCardBackgroundImage', title: 'Card Background Image', type: 'image' },
    { name: 'roleThumbnailImage', title: 'Thumbnail Image', type: 'image' },
    {
      name: 'roleLevel',
      title: 'Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'Beginner' },
          { title: 'Intermediate', value: 'Intermediate' },
          { title: 'Advanced', value: 'Advanced' },
        ],
      },
    },
    {
      name: 'requiredSkills',
      title: 'Required Skills',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of skills required for this role for analysis',
    },
    {
      name: 'recommendedProjects',
      title: 'Recommended Projects',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'certifications',
      title: 'Certifications',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
}

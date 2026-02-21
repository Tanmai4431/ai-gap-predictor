export const roadmapTemplates = {
  name: 'roadmapTemplates',
  title: 'Roadmap Templates',
  type: 'document',
  fields: [
    {
      name: 'role',
      title: 'Role',
      type: 'reference',
      to: [{ type: 'roles' }],
    },
    { name: 'roadmapTitle', title: 'Roadmap Title', type: 'string' },
    { name: 'roadmapDescription', title: 'Description', type: 'text' },
    { name: 'roadmapBannerImage', title: 'Banner Image', type: 'image' },
    {
      name: 'roadmapSteps',
      title: 'Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'stepTitle', title: 'Step Title', type: 'string' },
            { name: 'stepDescription', title: 'Step Description', type: 'text' },
            { name: 'stepImage', title: 'Step Image', type: 'image' },
          ],
        },
      ],
    },
  ],
}

export const learningResources = {
  name: 'learningResources',
  title: 'Learning Resources',
  type: 'document',
  fields: [
    {
      name: 'role',
      title: 'Role',
      type: 'reference',
      to: [{ type: 'roles' }],
    },
    { name: 'resourceCategoryTitle', title: 'Category Title', type: 'string' },
    { name: 'resourceCategoryImage', title: 'Category Image', type: 'image' },
    {
      name: 'resources',
      title: 'Resources',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            {
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: 'YouTube', value: 'YouTube' },
                  { title: 'Course', value: 'Course' },
                  { title: 'Docs', value: 'Docs' },
                  { title: 'Blog', value: 'Blog' },
                ],
              },
            },
            { name: 'link', title: 'Link', type: 'url' },
            {
              name: 'difficulty',
              title: 'Difficulty',
              type: 'string',
              options: {
                list: [
                  { title: 'Beginner', value: 'Beginner' },
                  { title: 'Intermediate', value: 'Intermediate' },
                  { title: 'Advanced', value: 'Advanced' },
                ],
              },
            },
            { name: 'resourceThumbnailImage', title: 'Thumbnail', type: 'image' },
          ],
        },
      ],
    },
  ],
}

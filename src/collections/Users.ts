import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    tokenExpiration: 7 * 24 * 60 * 60, // 7 days
    verify: true,
  },
  fields: [
    {
      type: 'text',
      name: 'name',
      required: true,
    },
  ],
}

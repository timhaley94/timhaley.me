// Decap CMS configuration for the local editor (http://localhost:4321/admin).
// Reference: https://decapcms.org/docs/configuration-options/

export const PUSH_PREFIX = 'cms:'; // scripts/editor.mjs pushes commits that start with this

export const config = {
  load_config_file: false,
  backend: {
    // Talks to `decap dev --mode git` (started by `npm run editor`), which
    // reads/writes files in this repo and commits each save.
    name: 'proxy',
    proxy_url: 'http://localhost:8081/api/v1',
    commit_messages: {
      create: `${PUSH_PREFIX} new post "{{slug}}"`,
      update: `${PUSH_PREFIX} update post "{{slug}}"`,
      delete: `${PUSH_PREFIX} delete post "{{slug}}"`,
      uploadMedia: `${PUSH_PREFIX} upload "{{path}}"`,
      deleteMedia: `${PUSH_PREFIX} delete "{{path}}"`,
    },
  },
  site_url: 'http://localhost:4321',
  display_url: 'http://localhost:4321',
  media_folder: 'public/images',
  public_folder: '/images',
  collections: [
    {
      name: 'blog',
      label: 'Blog posts',
      label_singular: 'post',
      folder: 'src/content/blog',
      create: true,
      slug: '{{slug}}',
      extension: 'md',
      format: 'frontmatter',
      preview_path: 'blog/{{slug}}',
      summary: '{{title}} · {{date | date("YYYY-MM-DD")}}',
      sortable_fields: ['date', 'title'],
      fields: [
        { label: 'Title', name: 'title', widget: 'string' },
        { label: 'Date', name: 'date', widget: 'datetime' },
        {
          label: 'Description',
          name: 'description',
          widget: 'text',
          required: false,
          hint: 'Optional. Used in RSS and link previews.',
        },
        {
          label: 'Draft',
          name: 'draft',
          widget: 'boolean',
          default: false,
          required: false,
          hint: 'Drafts show up locally but are hidden on the live site.',
        },
        {
          label: 'Body',
          name: 'body',
          widget: 'markdown',
          // Markdown first; toggle to rich text (WYSIWYG) in the editor toolbar.
          modes: ['raw', 'rich_text'],
        },
      ],
    },
  ],
};

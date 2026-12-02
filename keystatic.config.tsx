// Keystatic: the visual editor for this portfolio.
// Open http://localhost:4321/keystatic while `npm run dev` is running.
// Everything you edit there is saved as files in this project.
import { config, fields, collection, singleton } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';

// Where uploaded images go (served from /images/...)
const workImage = (label: string) =>
  fields.image({ label, directory: 'public/images/work', publicPath: '/images/work/' });

// Building blocks you can insert into a case study story
const storyBlocks = {
  section: wrapper({
    label: 'Section',
    description: 'A titled part of the story: title above its text',
    schema: {
      title: fields.text({ label: 'Section title', description: 'Short label, e.g. Outcome, Process, Solution' }),
    },
  }),
  figure: block({
    label: 'Image',
    description: 'One full-width image with an optional caption',
    schema: {
      src: workImage('Image'),
      alt: fields.text({ label: 'Describe the image', description: 'For screen readers and if the image fails to load' }),
      caption: fields.text({ label: 'Caption (optional)' }),
    },
  }),
  imagePair: block({
    label: 'Image pair',
    description: 'Two images side by side',
    schema: {
      firstSrc: workImage('First image'),
      firstAlt: fields.text({ label: 'Describe the first image' }),
      firstCaption: fields.text({ label: 'First caption (optional)' }),
      secondSrc: workImage('Second image'),
      secondAlt: fields.text({ label: 'Describe the second image' }),
      secondCaption: fields.text({ label: 'Second caption (optional)' }),
    },
  }),
  quote: block({
    label: 'Quote',
    description: 'A pull quote from a user or stakeholder',
    schema: {
      text: fields.text({ label: 'Quote', multiline: true }),
      by: fields.text({ label: 'Who said it', description: 'Their role, e.g. Operations manager' }),
    },
  }),
  metrics: block({
    label: 'Metrics',
    description: 'Up to three big numbers with labels',
    schema: {
      value1: fields.text({ label: 'Number 1', description: 'e.g. 32%' }),
      label1: fields.text({ label: 'Label 1', description: 'e.g. Faster task completion' }),
      value2: fields.text({ label: 'Number 2' }),
      label2: fields.text({ label: 'Label 2' }),
      value3: fields.text({ label: 'Number 3' }),
      label3: fields.text({ label: 'Label 3' }),
    },
  }),
};

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Lisa Nguyen · Portfolio' },
    navigation: {
      'Case studies': ['work'],
      Pages: ['home', 'about'],
    },
  },

  collections: {
    work: collection({
      label: 'Case studies',
      slugField: 'title',
      path: 'src/content/work/*',
      format: { contentField: 'story' },
      entryLayout: 'content',
      columns: ['title', 'order'],
      schema: {
        title: fields.slug({
          name: { label: 'Title' },
          slug: { label: 'Web address', description: 'Becomes /work/your-address/' },
        }),
        order: fields.integer({ label: 'Position on the Work page', description: '1 = first', defaultValue: 1 }),

        comingSoon: fields.checkbox({
          label: 'Coming soon',
          description: 'Lists the project without letting visitors open the case study. You can still open it at localhost.',
          defaultValue: false,
        }),

        cover: workImage('Cover image (Work page)'),
        coverAlt: fields.text({ label: 'Describe the cover image' }),

        company: fields.text({ label: 'Company' }),
        year: fields.text({ label: 'Year' }),
        summary: fields.text({ label: 'Description', description: 'Shown under the title on the Work page and under the title on the case study', multiline: true }),

        overview: fields.text({ label: 'Overview (left column)', description: 'Two or three short sentences', multiline: true }),
        problem: fields.text({ label: 'Problem (left column)', description: 'What needed solving, in two or three short sentences', multiline: true }),
        team: fields.text({ label: 'Team' }),
        timeline: fields.text({ label: 'Timeline' }),
        platform: fields.text({ label: 'Platform' }),

        hero: workImage('Hero image (top of the case study)'),
        heroAlt: fields.text({ label: 'Describe the hero image' }),

        story: fields.markdoc({
          label: 'Story',
          description: 'Write the case study. Use + or / to insert a Section, Image, Image pair, Quote or Metrics.',
          options: {
            image: { directory: 'public/images/work', publicPath: '/images/work/' },
          },
          components: storyBlocks,
        }),
      },
    }),
  },

  singletons: {
    home: singleton({
      label: 'Work page intro',
      path: 'src/content/pages/home',
      format: { data: 'json' },
      schema: {
        eyebrow: fields.text({ label: 'Small label above the headline' }),
        headline: fields.text({ label: 'Headline', description: 'Wrap words in *asterisks* to show them in italics', multiline: true }),
        intro: fields.text({ label: 'Short bio in the sidebar', multiline: true }),
      },
    }),

    about: singleton({
      label: 'About page',
      path: 'src/content/pages/about',
      format: { data: 'json' },
      schema: {
        lede: fields.text({ label: 'Line under "Hi, I\'m Lisa."', multiline: true }),
        portrait: fields.image({ label: 'Headshot (shown below your bio)', directory: 'public/images/about', publicPath: '/images/about/' }),
        portraitAlt: fields.text({ label: 'Describe the portrait' }),
        background: fields.text({
          label: 'Background',
          description: 'Leave a blank line between paragraphs',
          multiline: true,
        }),
        experience: fields.array(
          fields.object({
            role: fields.text({ label: 'Company', description: 'e.g. Klaviyo' }),
            years: fields.text({ label: 'Years', description: 'e.g. 2020 - 2023' }),
          }),
          { label: 'Experience', itemLabel: (item) => item.fields.role.value || 'New company' }
        ),
      },
    }),
  },
});

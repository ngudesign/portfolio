// How each block in a case study story (written in Keystatic) is displayed.
import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    section: {
      render: component('./src/components/story/Section.astro'),
      attributes: { title: { type: String } },
    },
    figure: {
      render: component('./src/components/story/StoryFigure.astro'),
      selfClosing: true,
      attributes: {
        src: { type: String },
        alt: { type: String },
        caption: { type: String },
      },
    },
    imagePair: {
      render: component('./src/components/story/ImagePair.astro'),
      selfClosing: true,
      attributes: {
        firstSrc: { type: String },
        firstAlt: { type: String },
        firstCaption: { type: String },
        secondSrc: { type: String },
        secondAlt: { type: String },
        secondCaption: { type: String },
      },
    },
    quote: {
      render: component('./src/components/story/Quote.astro'),
      selfClosing: true,
      attributes: { text: { type: String }, by: { type: String } },
    },
    metrics: {
      render: component('./src/components/story/Metrics.astro'),
      selfClosing: true,
      attributes: {
        value1: { type: String }, label1: { type: String },
        value2: { type: String }, label2: { type: String },
        value3: { type: String }, label3: { type: String },
      },
    },
  },
});

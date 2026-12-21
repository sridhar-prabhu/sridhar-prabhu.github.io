# Publishing on [my homepage](https://sridhar-prabhu.github.io/)

[Edit the Research introduction](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/edit/main/_includes/research.md). Wrap highlighted words in `<mark>...</mark>`.

## Blogs

[Edit the sample blog](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/edit/main/_posts/2026-12-20-what-should-a-sensor-tell-us.md) or copy it into a new file in `_posts`. Use a filename like `2026-12-20-my-topic.md` and keep `section: blogs`. The first paragraphs form the preview. Leave out the figure line for a text-only post, or uncomment it to add media. Blogs ignore highlighting.

## Research

Set `featured: true` for a highlighted research post. Omit it for the normal background.

Each post is one Markdown file. GitHub Pages builds the list and detail pages automatically, newest first.

1. [Upload your figure](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/upload/main/media) and commit it to main. Use a simple filename like `waves.gif`. PNG, JPG, SVG, animated GIF, MP4 and WebP work. Uploaded GIFs show their first frame until hovered. Tap or press Enter to toggle playback. Click the title to open the post. A roughly square figure fits best.
2. [Create a post](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/new/main/_posts). Name it `YYYY-MM-DD-short-title.md` using the publication date, for example `2026-01-12-wave-guide.md`. Keep the `.md` extension or the post will be skipped. Use today or an earlier date. Future posts need a new build after their date.
3. Copy the template below including both lines of three dashes. Change the text and filename. For blogs use the sample above.
4. Commit to main. Check [deployment progress](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/actions), then refresh the homepage.

```markdown
---
layout: post
section: research
featured: false
title: "Title of my post"
figure: /media/waves.gif
authors: "Sridhar Prabhu and collaborators"
venue: "Journal or conference"
summary: "One or two sentences about the result."
resources:
  - label: "arXiv"
    url: "https://example.org/paper"
  - label: "Twitter"
    url: "https://example.org/code"
---

Write the full post here. Use blank lines between paragraphs.

## More details

Use **bold text**, [a link](https://example.org) or another figure.

![Describe the figure](/media/waves.gif)
```

- Delete any optional lines you don't need, including authors, venue, or the figure line for a text-only blog.
- The date next to the title comes from the filename. Authors go under the title. The summary appears on the homepage and full post. Use Markdown for links, for example `summary: "Read the [paper](https://example.org/paper) or explore the [code](https://example.org/code)."` Write the expanded text below the second `---` and remove the sample paragraphs and image.
- Each resource uses two lines. Repeat the label and URL pair for arXiv, Twitter, data, or any other links. Keep indentation. Delete the whole resources block for no links.
- Clicking the row opens the full post. To bypass it, add `destination: "https://example.org/paper"` above the closing dashes.
- Add `published: false` above the closing dashes to hide a post. Files in this public repository remain public.
- [Edit the existing research post](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/edit/main/_posts/2026-01-01-example.md) or [browse posts](https://github.com/sridhar-prabhu/sridhar-prabhu.github.io/tree/main/_posts). Keep filenames stable to preserve links.

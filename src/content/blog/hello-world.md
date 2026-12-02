---
title: Hello, world
date: 2026-12-02T12:00:00.000Z
description: A kitchen-sink post showing every kind of content this blog supports.
draft: false
---

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

This first post is a **kitchen sink**: it has every kind of formatting the blog supports, so you can see how each one looks in the current theme. Here's _italic_, **bold**, **_bold italic_**, ~~strikethrough~~, `inline code`, <mark>highlighted text</mark>, <kbd>Ctrl</kbd> + <kbd>C</kbd>, H<sub>2</sub>O, and E = mc<sup>2</sup>.

## Links

Here is [an inline link](https://astro.build), a [link with a title](https://decapcms.org 'Decap CMS'), an autolinked URL like https://example.com, and a link to [another part of this page](#lists). You can also use [reference-style links][ref].

[ref]: https://commonmark.org/help/

## Images

A plain markdown image:

![A river winding through a misty valley](/images/hello-world-river.jpg)

An image with a caption, written in HTML:

<figure>
  <img src="/images/hello-world-path.jpg" alt="A path through a green forest" />
  <figcaption>A figure with a caption. Photo via Lorem Picsum / Unsplash.</figcaption>
</figure>

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.

## Lists

An unordered list:

- Lorem ipsum dolor sit amet
- Consectetur adipiscing elit
  - Nested item one
  - Nested item two
    - Even deeper
- Sed do eiusmod tempor

An ordered list:

1. First, preheat the oven
2. Then, mix the ingredients
   1. Dry ingredients first
   2. Then the wet ones
3. Finally, bake for 30 minutes

A task list:

- [x] Set up the blog
- [x] Write the first post
- [ ] Write the second post

## Quotes

> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
>
> — Someone Famous

> Quotes can be nested, too:
>
> > Donec ullamcorper nulla non metus auctor fringilla.
>
> And they can contain **formatting** and [links](https://example.com).

## Code

Some JavaScript, with syntax highlighting:

```js
function greet(name) {
  const greeting = `Hello, ${name}!`;
  console.log(greeting);
  return greeting;
}

greet('world');
```

And a shell command:

```bash
npm run editor
```

## Tables

| Feature     | Supported | Notes                    |
| ----------- | :-------: | ------------------------ |
| Images      |    Yes    | Drag & drop in the editor |
| Code blocks |    Yes    | Syntax highlighted       |
| Tables      |    Yes    | Columns can be aligned   |
| Footnotes   |    Yes    | See the bottom of the post |
| Math        |    Yes    | LaTeX, via KaTeX         |

## Embeds

Raw HTML works anywhere in a post, so you can embed things like a YouTube video:

<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>

Or a collapsible section:

<details>
  <summary>Click to expand</summary>
  <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.</p>
</details>

---

## Headings

The `##` headings above are level two. Here are the rest:

### Heading level three

Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.

#### Heading level four

At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.

##### Heading level five

Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.

###### Heading level six

Et harum quidem rerum facilis est et expedita distinctio.

## Math

Math is written in LaTeX. Wrap it in single dollar signs for inline math, like $a^2 + b^2 = c^2$ or $e^{i\pi} + 1 = 0$, and in double dollar signs for a display equation on its own line:

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

To write a literal dollar sign, escape it: this coffee cost \$4.

The theme also has theorem and proof blocks, which number themselves and end the proof with a box:

<div class="theorem">

$\sqrt{2}$ is irrational.

</div>

<div class="proof">

Suppose, for contradiction, that $\sqrt{2}$ is rational. Then we can write $\sqrt{2} = \frac{p}{q}$ for integers $p$ and $q \neq 0$ with no common factor.[^lowest] Squaring both sides gives

$$
p^2 = 2q^2,
$$

so $p^2$ is even, which means $p$ is even.[^even] Write $p = 2k$. Substituting,

$$
\begin{aligned}
(2k)^2 &= 2q^2 \\
4k^2 &= 2q^2 \\
q^2 &= 2k^2,
\end{aligned}
$$

so $q^2$ is even, and therefore $q$ is even as well.[^even] But then $p$ and $q$ share the factor $2$, contradicting our choice of $\frac{p}{q}$ in lowest terms. So $\sqrt{2}$ is irrational.

</div>

## Footnotes and sidenotes

Footnotes are handy for asides.[^1] They're collected at the bottom of the post automatically, numbered in the order they first appear.[^note] A footnote can be as long as you like, with several paragraphs, links, or math in it.[^long]

Sidenotes sit in the margin beside the text instead of at the bottom, like in a Tufte-style book.<label for="sn-margin" class="sidenote-toggle sidenote-number"></label><input type="checkbox" id="sn-margin" class="sidenote-toggle" /><span class="sidenote">This is a sidenote. On a narrow screen, tap its number to show it.</span> They take a few lines of HTML, and each one needs its own `id`. A sidenote can also be unnumbered, marked with a ⊕ on narrow screens.<label for="mn-unnumbered" class="sidenote-toggle">⊕</label><input type="checkbox" id="mn-unnumbered" class="sidenote-toggle" /><span class="sidenote">An unnumbered margin note, for an aside that doesn't need a reference.</span>

Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.

[^1]: This is the first footnote.
[^note]: Footnotes can have names instead of numbers, but they're still numbered in order.
[^lowest]: Any fraction can be reduced to lowest terms by dividing out the greatest common divisor of $p$ and $q$.
[^even]: If $p$ were odd, say $p = 2m + 1$, then $p^2 = 4m^2 + 4m + 1$ would be odd too. This footnote is referenced twice in the proof, and both references link here.
[^long]: This footnote has more than one paragraph.

    Indent the following paragraphs by four spaces to keep them in the same footnote. Links work here too: the proof above is [a classic](https://en.wikipedia.org/wiki/Square_root_of_2#Proofs_of_irrationality), often credited to the Pythagoreans.

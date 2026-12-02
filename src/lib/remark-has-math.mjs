// Marks posts that contain math ($...$ or $$...$$) so the layout only loads
// the KaTeX stylesheet and fonts on pages that need them.
// Must run after remark-math, which creates the `math` / `inlineMath` nodes.
export default function remarkHasMath() {
  return (tree, file) => {
    let found = false;
    const walk = (node) => {
      if (found) return;
      if (node.type === 'math' || node.type === 'inlineMath') found = true;
      else node.children?.forEach(walk);
    };
    walk(tree);
    file.data.astro ??= {};
    file.data.astro.frontmatter ??= {};
    file.data.astro.frontmatter.hasMath = found;
  };
}

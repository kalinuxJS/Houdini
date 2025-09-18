if (CSS.paintWorklet) {
  // 将 Paint Worklet 代码作为 Data URL 嵌入
  const paintWorkletCode = `
registerLayout('grid-layout', class {
  static get inputProperties() {
    return ['--grid-item-width', '--grid-item-height'];
  }

  *intrinsicSizes() {}

  *layout(children, edges, constraints, styleMap) {
    const childFragments = yield children.map((child) = >{
      return child.layoutNextFragment();
    });

    let x = edges.inlineStart;
    let y = edges.blockStart;
    const gridItemWidth = styleMap.get('--grid-item-width').value;
    const gridItemHeight = styleMap.get('--grid-item-height').value;

    for (let i = 0; i < childFragments.length; i++) {
      const childFragment = childFragments[i];
      childFragment.inlineOffset = x;
      childFragment.blockOffset = y;
      childFragment.inlineSize = gridItemWidth;
      childFragment.blockSize = gridItemHeight;

      x += gridItemWidth;
      if (x >= constraints.fixedInlineSize) {
        x = edges.inlineStart;
        y += gridItemHeight;
      }
    }

    return {
      childFragments,
      inlineSize: constraints.fixedInlineSize,
      blockSize: y + gridItemHeight - edges.blockStart
    };
  }
});
  `;

  CSS.paintWorklet
    .addModule("data:text/javascript," + encodeURIComponent(paintWorkletCode))
    .then(() => {
      console.log("Paint Worklet加载成功");
    })
    .catch((error) => {
      console.error("Paint Worklet加载失败", error);
    });
} else {
  console.error("浏览器不支持CSS.paintWorklet");
}

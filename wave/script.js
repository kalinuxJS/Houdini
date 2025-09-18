if (CSS.paintWorklet) {
  // 将 Paint Worklet 代码作为 Data URL 嵌入
  const paintWorkletCode = `
    registerPaint(
      "wavyBackground",
      class {
        static get inputProperties() {
          return ["--wave-color", "--wave-height", "--wave-frequency"];
        }

        paint(ctx, size, properties) {
          // 获取 CSS 变量值，并提供默认值
          const color = properties.get("--wave-color") || "blue";
          const height = parseFloat(properties.get("--wave-height")) || 20;
          const frequency = parseFloat(properties.get("--wave-frequency")) || 0.01;

          console.log("Paint Worklet 执行中:", { color, height, frequency, size });

          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();

          for (let x = 0; x < size.width; x++) {
            const y = Math.sin(x * frequency) * height + size.height / 2;

            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.stroke();
        }
      }
    );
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

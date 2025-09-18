// Animation Worklet 代码
// 这个文件包含在独立的 Worklet 线程中运行的动画逻辑

// 注册 Animation Worklet
if (typeof registerAnimator !== "undefined") {
  class ParticleAnimator {
    constructor(options) {
      this.containerWidth = options.containerWidth || 800;
      this.containerHeight = options.containerHeight || 400;
      this.speed = options.animationSpeed || 1;
      this.particleCount = options.particleCount || 50;
      this.particleSize = options.particleSize || 4;

      // 初始化粒子数据
      this.particles = [];
      this.initParticles();
    }

    // 初始化粒子数组
    initParticles() {
      this.particles = [];
      for (let i = 0; i < this.particleCount; i++) {
        this.particles.push({
          x: Math.random() * this.containerWidth,
          y: Math.random() * this.containerHeight,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * this.particleSize + 1,
          opacity: Math.random() * 0.8 + 0.2,
          hue: Math.random() * 360,
          life: Math.random() * 1000 + 500,
        });
      }
    }

    // 动画函数 - 在每一帧调用
    animate(currentTime, effect) {
      // 更新粒子位置
      this.particles.forEach((particle, index) => {
        // 更新位置
        particle.x += particle.vx * this.speed;
        particle.y += particle.vy * this.speed;

        // 边界检测和反弹
        if (particle.x <= 0 || particle.x >= this.containerWidth) {
          particle.vx *= -1;
          particle.x = Math.max(0, Math.min(this.containerWidth, particle.x));
        }
        if (particle.y <= 0 || particle.y >= this.containerHeight) {
          particle.vy *= -1;
          particle.y = Math.max(0, Math.min(this.containerHeight, particle.y));
        }

        // 更新生命周期
        particle.life -= 16; // 假设60fps，每帧约16ms

        // 如果粒子生命周期结束，重新生成
        if (particle.life <= 0) {
          particle.x = Math.random() * this.containerWidth;
          particle.y = Math.random() * this.containerHeight;
          particle.vx = (Math.random() - 0.5) * 2;
          particle.vy = (Math.random() - 0.5) * 2;
          particle.life = Math.random() * 1000 + 500;
          particle.hue = Math.random() * 360;
        }

        // 更新透明度（基于生命周期）
        particle.opacity = Math.max(0.1, particle.life / 1000);
      });
    }
  }

  // 注册动画器
  registerAnimator("particle-animator", ParticleAnimator);
}

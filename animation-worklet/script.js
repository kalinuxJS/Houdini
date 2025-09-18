// 主脚本文件 - 控制粒子动画和用户交互

class ParticleAnimationController {
  constructor() {
    this.particles = [];
    this.animationId = null;
    this.isRunning = false;
    this.particleCount = 50;
    this.animationSpeed = 1;
    this.particleSize = 4;
    this.container = null;
    this.containerRect = null;

    this.init();
  }

  async init() {
    // 检查浏览器支持
    if (!CSS.animationWorklet) {
      this.showError("浏览器不支持 CSS Animation Worklet");
      return;
    }

    // 加载 Animation Worklet
    try {
      await CSS.animationWorklet.addModule("animation-worklet.js");
      console.log("✅ Animation Worklet 加载成功");
    } catch (error) {
      console.error("❌ Animation Worklet 加载失败:", error);
      this.showError("Animation Worklet 加载失败，使用传统动画");
    }

    // 初始化UI
    this.initUI();
    this.createParticles();
    this.setupEventListeners();
  }

  initUI() {
    // 更新控制面板数值显示
    this.updateSliderValues();
  }

  createParticles() {
    this.container = document.getElementById("particleContainer");
    this.container.innerHTML = "";
    this.particles = [];

    // 获取容器尺寸
    this.updateContainerSize();

    // 创建粒子数据
    for (let i = 0; i < this.particleCount; i++) {
      const particle = {
        x: Math.random() * this.containerRect.width,
        y: Math.random() * this.containerRect.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * this.particleSize + 1,
        opacity: Math.random() * 0.8 + 0.2,
        hue: Math.random() * 360,
        life: Math.random() * 1000 + 500,
        element: null,
      };

      // 创建DOM元素
      const element = document.createElement("div");
      element.className = "particle";
      element.style.position = "absolute";
      element.style.borderRadius = "50%";
      element.style.pointerEvents = "none";
      element.style.willChange = "transform, opacity";
      element.style.left = particle.x + "px";
      element.style.top = particle.y + "px";
      element.style.width = particle.size + "px";
      element.style.height = particle.size + "px";
      element.style.background = `hsl(${particle.hue}, 70%, 60%)`;
      element.style.opacity = particle.opacity;

      this.container.appendChild(element);
      particle.element = element;
      this.particles.push(particle);
    }
  }

  setupEventListeners() {
    // 控制按钮
    document
      .getElementById("startBtn")
      .addEventListener("click", () => this.startAnimation());
    document
      .getElementById("pauseBtn")
      .addEventListener("click", () => this.pauseAnimation());
    document
      .getElementById("resetBtn")
      .addEventListener("click", () => this.resetAnimation());
    document
      .getElementById("addParticleBtn")
      .addEventListener("click", () => this.addParticle());

    // 滑块控制
    document.getElementById("particleCount").addEventListener("input", (e) => {
      this.particleCount = parseInt(e.target.value);
      document.getElementById("particleCountValue").textContent =
        this.particleCount;
      this.resetAnimation();
    });

    document.getElementById("animationSpeed").addEventListener("input", (e) => {
      this.animationSpeed = parseFloat(e.target.value);
      document.getElementById("animationSpeedValue").textContent =
        this.animationSpeed;
    });

    document.getElementById("particleSize").addEventListener("input", (e) => {
      this.particleSize = parseInt(e.target.value);
      document.getElementById("particleSizeValue").textContent =
        this.particleSize;
      this.resetAnimation();
    });

    // 窗口大小变化
    window.addEventListener("resize", () => {
      this.updateContainerSize();
    });

    // 初始化容器尺寸
    this.updateContainerSize();
  }

  updateContainerSize() {
    this.containerRect = this.container.getBoundingClientRect();
  }

  startAnimation() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.animate();

    // 更新UI状态
    document.querySelector(".animation-demo").classList.add("running");
    document.querySelector(".animation-demo").classList.remove("paused");

    console.log("🚀 粒子动画已启动");
  }

  pauseAnimation() {
    if (!this.isRunning) return;

    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    // 更新UI状态
    document.querySelector(".animation-demo").classList.add("paused");
    document.querySelector(".animation-demo").classList.remove("running");

    console.log("⏸️ 粒子动画已暂停");
  }

  resetAnimation() {
    this.pauseAnimation();
    this.createParticles();

    // 更新UI状态
    document
      .querySelector(".animation-demo")
      .classList.remove("running", "paused");

    console.log("🔄 粒子动画已重置");
  }

  addParticle() {
    if (!this.isRunning) {
      this.createParticles();
      return;
    }

    // 添加新粒子
    const particle = {
      x: Math.random() * this.containerRect.width,
      y: Math.random() * this.containerRect.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * this.particleSize + 1,
      opacity: Math.random() * 0.8 + 0.2,
      hue: Math.random() * 360,
      life: Math.random() * 1000 + 500,
      element: null,
    };

    // 创建DOM元素
    const element = document.createElement("div");
    element.className = "particle";
    element.style.position = "absolute";
    element.style.borderRadius = "50%";
    element.style.pointerEvents = "none";
    element.style.willChange = "transform, opacity";
    element.style.left = particle.x + "px";
    element.style.top = particle.y + "px";
    element.style.width = particle.size + "px";
    element.style.height = particle.size + "px";
    element.style.background = `hsl(${particle.hue}, 70%, 60%)`;
    element.style.opacity = particle.opacity;

    this.container.appendChild(element);
    particle.element = element;
    this.particles.push(particle);
    this.particleCount++;

    console.log("✨ 添加了新粒子");
  }

  animate() {
    if (!this.isRunning) return;

    // 更新粒子位置
    this.particles.forEach((particle) => {
      // 更新位置
      particle.x += particle.vx * this.animationSpeed;
      particle.y += particle.vy * this.animationSpeed;

      // 边界检测和反弹
      if (particle.x <= 0 || particle.x >= this.containerRect.width) {
        particle.vx *= -1;
        particle.x = Math.max(
          0,
          Math.min(this.containerRect.width, particle.x)
        );
      }
      if (particle.y <= 0 || particle.y >= this.containerRect.height) {
        particle.vy *= -1;
        particle.y = Math.max(
          0,
          Math.min(this.containerRect.height, particle.y)
        );
      }

      // 更新生命周期
      particle.life -= 16; // 假设60fps，每帧约16ms

      // 如果粒子生命周期结束，重新生成
      if (particle.life <= 0) {
        particle.x = Math.random() * this.containerRect.width;
        particle.y = Math.random() * this.containerRect.height;
        particle.vx = (Math.random() - 0.5) * 2;
        particle.vy = (Math.random() - 0.5) * 2;
        particle.life = Math.random() * 1000 + 500;
        particle.hue = Math.random() * 360;
      }

      // 更新透明度（基于生命周期）
      particle.opacity = Math.max(0.1, particle.life / 1000);

      // 更新DOM元素
      particle.element.style.left = particle.x + "px";
      particle.element.style.top = particle.y + "px";
      particle.element.style.opacity = particle.opacity;
      particle.element.style.background = `hsl(${particle.hue}, 70%, 60%)`;
    });

    // 继续动画
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  updateSliderValues() {
    document.getElementById("particleCountValue").textContent =
      this.particleCount;
    document.getElementById("animationSpeedValue").textContent =
      this.animationSpeed;
    document.getElementById("particleSizeValue").textContent =
      this.particleSize;
  }

  showError(message) {
    const container = document.getElementById("particleContainer");
    container.innerHTML = `<div class="loading">${message}</div>`;
  }
}

// 页面加载完成后初始化
document.addEventListener("DOMContentLoaded", () => {
  new ParticleAnimationController();
});

// 导出类供其他脚本使用
window.ParticleAnimationController = ParticleAnimationController;

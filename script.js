document.addEventListener('DOMContentLoaded', () => {

  const music = document.getElementById('bg-music');

  /* 1. CONTROL DE ESCENAS */
  function showScene(sceneId) {
    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
    const activeScene = document.getElementById(sceneId);
    activeScene.classList.add('active');
    return activeScene;
  }

  /* 2. SECUENCIA TEMPORIZADA (TIMELINE) */
  // Intro secuencia de texto
  setTimeout(() => document.getElementById('s1-t2').classList.add('show'), 2000);
  setTimeout(() => document.getElementById('s1-t3').classList.add('show'), 4000);
  setTimeout(() => {
    const btn = document.getElementById('start-btn');
    btn.style.display = 'inline-block';
    setTimeout(() => btn.classList.add('show'), 50);
  }, 5500);

  // Al presionar el botón ABRIR
  document.getElementById('start-btn').addEventListener('click', () => {
    music.play().catch(e => console.log("Error al reproducir audio:", e));
    runExperience();
  });

  function runExperience() {
    // ESCENA 2: TÚ + Foto 1
    showScene('scene-2');
    setTimeout(() => document.getElementById('s2-1').classList.add('show'), 500);
    setTimeout(() => document.getElementById('s2-2').classList.add('show'), 2000);
    setTimeout(() => document.getElementById('s2-3').classList.add('show'), 3500);
    setTimeout(() => document.getElementById('s2-4').classList.add('show'), 5000);
    setTimeout(() => document.getElementById('s2-5').classList.add('show'), 6500);

    // ESCENA 3: Foto 2 (Segundo 12)
    setTimeout(() => {
      showScene('scene-3');
    }, 12000);

    // Transición Foto 2 -> Foto 3 (Segundo 17)
    setTimeout(() => {
      const img = document.getElementById('s3-img');
      const t1 = document.getElementById('s3-t1');
      const t2 = document.getElementById('s3-t2');

      img.style.opacity = '0';
      t1.style.opacity = '0';
      t2.style.opacity = '0';

      setTimeout(() => {
        img.src = 'img/foto3.jpg';
        t1.innerText = 'Tu forma de ser.';
        t2.innerText = 'Eso que hace que no pueda imaginar mis días sin ti.';
        img.style.opacity = '1';
        t1.style.opacity = '1';
        t2.style.opacity = '1';
      }, 800);
    }, 17000);

    // ESCENA 4: MI MENSAJE + Foto 4 (Segundo 24)
    setTimeout(() => {
      showScene('scene-4');
      setTimeout(() => document.getElementById('s4-1').classList.add('show'), 2500);
      setTimeout(() => document.getElementById('s4-2').classList.add('show'), 5500);
      setTimeout(() => document.getElementById('s4-3').classList.add('show'), 8000);
      setTimeout(() => document.getElementById('s4-4').classList.add('show'), 10500);
    }, 24000);

    // ESCENA 5: EL FINAL + Foto 5 (Segundo 39)
    setTimeout(() => {
      showScene('scene-5');
      setTimeout(() => document.getElementById('s5-1').classList.add('show'), 1500);
      setTimeout(() => document.getElementById('s5-2').classList.add('show'), 3500);
      setTimeout(() => document.getElementById('s5-3').classList.add('show'), 5500);
      setTimeout(() => document.getElementById('s5-4').classList.add('show'), 7500);
      setTimeout(() => document.getElementById('s5-5').classList.add('show'), 9000);
    }, 39000);
  }

  /* 3. INTERACCIÓN AL TOCAR PANTALLA */
  document.addEventListener('pointerdown', (e) => {
    const heart = document.createElement('div');
    heart.className = 'tap-heart';
    heart.innerHTML = '❤️';
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  });

  /* 4. CANVAS: ESTRELLAS TITILANTES Y CORAZONES FLOTANTES */
  const canvas = document.getElementById('canvas-bg');
  const ctx = canvas.getContext('2d');
  let elements = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Star {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.opacity = Math.random();
      this.speedOpacity = Math.random() * 0.02 + 0.005;
    }
    update() {
      this.opacity += this.speedOpacity;
      if (this.opacity > 1 || this.opacity < 0) {
        this.speedOpacity = -this.speedOpacity;
      }
    }
    draw() {
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(this.opacity)})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  class HeartParticle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 20;
      this.size = Math.random() * 10 + 6;
      this.speedY = Math.random() * 0.6 + 0.2;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.swing = Math.random() * 0.02;
      this.step = Math.random() * 100;
    }
    update() {
      this.y -= this.speedY;
      this.step += this.swing;
      this.x += Math.sin(this.step) * 0.4;
      if (this.y < -20) this.reset();
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.fillStyle = `rgba(255, 75, 110, ${this.opacity})`;
      ctx.beginPath();
      const topCurve = this.size * 0.3;
      ctx.moveTo(0, topCurve);
      ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurve);
      ctx.bezierCurveTo(-this.size / 2, (this.size + topCurve) / 2, 0, this.size, 0, this.size);
      ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurve) / 2, this.size / 2, topCurve);
      ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurve);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 75; i++) elements.push(new Star());
  for (let i = 0; i < 20; i++) elements.push(new HeartParticle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    elements.forEach(el => {
      el.update();
      el.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();

});
/* =========================================================
   FOREVER BEGINS TODAY — script.js
   Vanilla JS. No frameworks, no libraries.
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     0. LOADING SCREEN
  --------------------------------------------------------- */
  const loadingScreen = document.getElementById('loading-screen');
  const loadingBarFill = document.getElementById('loading-bar-fill');
  let progress = 0;
  const loadingInterval = setInterval(() => {
    progress += Math.random() * 18 + 6;
    if (progress >= 100) {
      progress = 100;
      loadingBarFill.style.width = progress + '%';
      clearInterval(loadingInterval);
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = 'auto';
        startEntranceAnimations();
        attemptMusicAutoplay();
      }, 400);
    } else {
      loadingBarFill.style.width = progress + '%';
    }
  }, 220);

  function startEntranceAnimations() {
    // reveal-up elements on hero already animate via CSS on load
  }

  /* ---------------------------------------------------------
     1. TWINKLING NIGHT SKY (canvas stars + moon)
  --------------------------------------------------------- */
  const skyCanvas = document.getElementById('sky-canvas');
  const skyCtx = skyCanvas.getContext('2d');
  let stars = [];

  function resizeSky() {
    skyCanvas.width = window.innerWidth;
    skyCanvas.height = document.documentElement.scrollHeight;
    generateStars();
  }

  function generateStars() {
    stars = [];
    const count = Math.floor((skyCanvas.width * skyCanvas.height) / 9000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * skyCanvas.width,
        y: Math.random() * skyCanvas.height,
        r: Math.random() * 1.4 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008
      });
    }
  }

  let skyTime = 0;
  function drawSky() {
    skyTime += 1;
    skyCtx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);
    stars.forEach(s => {
      const twinkle = (Math.sin(skyTime * s.speed + s.phase) + 1) / 2;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fillStyle = `rgba(255,255,255,${0.25 + twinkle * 0.65})`;
      skyCtx.shadowColor = '#ff87d6';
      skyCtx.shadowBlur = twinkle * 3;
      skyCtx.fill();
    });
    requestAnimationFrame(drawSky);
  }

  resizeSky();
  window.addEventListener('resize', debounce(resizeSky, 300));
  drawSky();

  /* ---------------------------------------------------------
     2. FLOATING HEARTS + ROSE PETALS
  --------------------------------------------------------- */
  const heartsField = document.getElementById('hearts-field');
  const petalsField = document.getElementById('petals-field');

  function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤';
    const size = Math.random() * 14 + 10;
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = size + 'px';
    heart.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
    const duration = Math.random() * 8 + 10;
    heart.style.animationDuration = duration + 's';
    heartsField.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }

  function spawnPetal() {
    const petal = document.createElement('div');
    petal.className = 'rose-petal';
    petal.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 10 + 8;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
    const duration = Math.random() * 7 + 9;
    petal.style.animationDuration = duration + 's';
    petalsField.appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000);
  }

  setInterval(spawnHeart, 900);
  setInterval(spawnPetal, 1300);
  for (let i = 0; i < 6; i++) { setTimeout(spawnHeart, i * 250); setTimeout(spawnPetal, i * 400); }

  /* ---------------------------------------------------------
     3. MOUSE FOLLOWER + CURSOR SPARKLE
  --------------------------------------------------------- */
  const cursorSparkle = document.getElementById('cursor-sparkle');
  const mouseFollower = document.getElementById('mouse-follower');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let followerX = mouseX, followerY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorSparkle.style.left = mouseX + 'px';
    cursorSparkle.style.top = mouseY + 'px';
    if (Math.random() > 0.85) spawnSparkleTrail(mouseX, mouseY);
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    mouseFollower.style.left = followerX + 'px';
    mouseFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  function spawnSparkleTrail(x, y) {
    const dot = document.createElement('div');
    dot.style.position = 'fixed';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.width = '4px';
    dot.style.height = '4px';
    dot.style.borderRadius = '50%';
    dot.style.background = '#ff87d6';
    dot.style.boxShadow = '0 0 8px #ff4db8';
    dot.style.pointerEvents = 'none';
    dot.style.zIndex = 9996;
    dot.style.transform = 'translate(-50%,-50%)';
    dot.style.transition = 'opacity .6s ease, transform .6s ease';
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.opacity = '0';
      dot.style.transform = 'translate(-50%,-50%) scale(0.2)';
    });
    setTimeout(() => dot.remove(), 650);
  }

  /* ---------------------------------------------------------
     4. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.fade-in-section, .reason-card, .timeline-item, .surprise-section').forEach(el => {
    revealObserver.observe(el);
  });

  /* ---------------------------------------------------------
     5. SMOOTH SCROLL — Open Surprise button
  --------------------------------------------------------- */
  document.getElementById('open-surprise-btn').addEventListener('click', () => {
    document.getElementById('countdown').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     6. COUNTDOWN TIMER — until 09 August (this or next year)
  --------------------------------------------------------- */
  function getNextTargetDate() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 7, 9, 0, 0, 0); // month 7 = August
    if (target.getTime() < now.getTime()) {
      target = new Date(year + 1, 7, 9, 0, 0, 0);
    }
    return target;
  }

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const countdownGrid = document.getElementById('countdown-grid');
  const countdownCelebrate = document.getElementById('countdown-celebrate');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const now = new Date().getTime();
    const target = getNextTargetDate().getTime();
    const diff = target - now;

    // "is it her birthday today" check (same calendar day, Aug 9)
    const today = new Date();
    const isBirthdayToday = today.getMonth() === 7 && today.getDate() === 9;

    if (diff <= 0 || isBirthdayToday) {
      countdownGrid.style.display = 'none';
      countdownCelebrate.classList.add('show');
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------
     7. TYPING ANIMATION — Love Letter
  --------------------------------------------------------- */
  const letterText =
`Happy Birthday, My Love Atika ❤️

Today is not just your birthday.

It is the day the world was blessed with someone as wonderful as you.

Thank you for making my life brighter.

Every smile of yours is my favorite memory.

Every laugh makes my heart happier.

No matter where life takes us,

I promise to stand beside you.

May all your dreams come true.

Happy Birthday, My Princess.

Forever Yours,

Shaan ❤️`;

  const letterTyped = document.getElementById('letter-typed');
  const letterSection = document.getElementById('letter');
  let letterTyping = false;
  let letterTyped_done = false;

  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !letterTyping && !letterTyped_done) {
        letterTyping = true;
        typeLetter();
      }
    });
  }, { threshold: 0.3 });
  letterObserver.observe(letterSection);

  function typeLetter() {
    let i = 0;
    function step() {
      if (i <= letterText.length) {
        letterTyped.textContent = letterText.slice(0, i);
        i += 2;
        setTimeout(step, 18);
      } else {
        letterTyped.textContent = letterText;
        letterTyped_done = true;
      }
    }
    step();
  }

  /* ---------------------------------------------------------
     8. BIRTHDAY CAKE — Blow the Candles
  --------------------------------------------------------- */
  const cakeEl = document.getElementById('cake');
  const blowBtn = document.getElementById('blow-candles-btn');
  const cakeCaption = document.getElementById('cake-caption');
  const bgMusic = document.getElementById('bg-music');
  let candlesBlown = false;

  blowBtn.addEventListener('click', (e) => {
    createRipple(e, blowBtn);
    if (candlesBlown) return;
    candlesBlown = true;
    cakeEl.classList.add('blown');
    cakeCaption.textContent = 'Happy Birthday, my love! 🎉';
    launchConfetti(90);
    launchFireworks(3);
    if (musicPlaying) {
      bgMusic.volume = Math.min(1, bgMusic.volume + 0.3);
    }
  });

  /* ---------------------------------------------------------
     9. PROPOSAL — CINEMATIC FINALE
  --------------------------------------------------------- */
  const yesBtn = document.getElementById('yes-btn');
  const hugBtn = document.getElementById('hug-btn');
  const hugOverlay = document.getElementById('hug-overlay');
  const hugCloseBtn = document.getElementById('hug-close-btn');
  const celebrationSection = document.getElementById('celebration');
  const proposalSection = document.getElementById('proposal');
  const constellationCanvas = document.getElementById('constellation-canvas');
  const constellationCtx = constellationCanvas.getContext('2d');
  const ringBoxWrap = document.getElementById('ring-box-wrap');
  const proposalTitle = document.getElementById('proposal-title');
  const proposalMessage = document.getElementById('proposal-message');
  const proposalButtons = document.getElementById('proposal-buttons');
  const finaleHand = document.getElementById('finale-hand');

  // --- 9a. Tiny synthesized heartbeat (no audio file needed) ---
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  // Unlock audio on the very first user interaction anywhere on the page.
  ['click', 'touchstart'].forEach(evt => {
    window.addEventListener(evt, () => getAudioCtx(), { once: true, passive: true });
  });

  function playHeartbeat() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    function thump(t, freq, gainAmt) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.6, t + 0.16);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(gainAmt, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    }
    // "lub-dub" x2
    thump(now, 70, 0.5);
    thump(now + 0.22, 55, 0.35);
    thump(now + 0.85, 70, 0.5);
    thump(now + 1.07, 55, 0.35);
  }

  // --- 9b. Stars slowly forming "Atika ❤" ---
  let constellationStars = [];
  let constellationRAF = null;

  function sizeConstellationCanvas() {
    const rect = proposalSection.getBoundingClientRect();
    constellationCanvas.width = window.innerWidth;
    constellationCanvas.height = Math.max(window.innerHeight, rect.height);
  }

  function computeTextPoints() {
    sizeConstellationCanvas();
    const w = constellationCanvas.width;
    const h = window.innerHeight;
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const octx = off.getContext('2d');
    octx.fillStyle = '#fff';
    const fontSize = Math.min(w / 7, 96);
    octx.font = `600 ${fontSize}px "Great Vibes", cursive`;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('Atika ❤', w / 2, h * 0.32);

    const data = octx.getImageData(0, 0, w, h).data;
    const points = [];
    const step = Math.max(2, Math.floor(w / 240));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const alpha = data[(y * w + x) * 4 + 3];
        if (alpha > 120) points.push({ x, y });
      }
    }
    // cap the point count for performance
    const maxPoints = 220;
    if (points.length > maxPoints) {
      const picked = [];
      const strideP = points.length / maxPoints;
      for (let i = 0; i < maxPoints; i++) picked.push(points[Math.floor(i * strideP)]);
      return picked;
    }
    return points;
  }

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function playConstellation(onDone) {
    const targets = computeTextPoints();
    constellationStars = targets.map(pt => ({
      x: Math.random() * constellationCanvas.width,
      y: Math.random() * window.innerHeight,
      tx: pt.x,
      ty: pt.y,
      size: Math.random() * 1.6 + 1.2
    }));

    const duration = 2200;
    const start = performance.now();

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = easeOutCubic(t);
      constellationCtx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);
      constellationStars.forEach(s => {
        const x = s.x + (s.tx - s.x) * eased;
        const y = s.y + (s.ty - s.y) * eased;
        constellationCtx.beginPath();
        constellationCtx.arc(x, y, s.size, 0, Math.PI * 2);
        constellationCtx.fillStyle = '#ffffff';
        constellationCtx.shadowColor = '#ff87d6';
        constellationCtx.shadowBlur = 8;
        constellationCtx.fill();
      });
      if (t < 1) {
        constellationRAF = requestAnimationFrame(frame);
      } else {
        twinkleFormedText();
        if (onDone) onDone();
      }
    }
    constellationRAF = requestAnimationFrame(frame);
  }

  function twinkleFormedText() {
    let tw = 0;
    function loop() {
      tw += 1;
      constellationCtx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);
      constellationStars.forEach((s, i) => {
        const twinkle = (Math.sin(tw * 0.05 + i) + 1) / 2;
        constellationCtx.beginPath();
        constellationCtx.arc(s.tx, s.ty, s.size, 0, Math.PI * 2);
        constellationCtx.fillStyle = `rgba(255,255,255,${0.5 + twinkle * 0.5})`;
        constellationCtx.shadowColor = '#ff87d6';
        constellationCtx.shadowBlur = 6 + twinkle * 6;
        constellationCtx.fill();
      });
      constellationRAF = requestAnimationFrame(loop);
    }
    loop();
  }

  // --- 9c. Full intro timeline, played once when the proposal comes into view ---
  let finaleIntroPlayed = false;

  function playFinaleIntro() {
    // Stage 1: constellation forms "Atika ❤" against the black backdrop
    playConstellation(() => {
      // Stage 2: dim the stars slightly and rise the ring box
      setTimeout(() => {
        constellationCanvas.style.opacity = '0.35';
        ringBoxWrap.classList.add('show');

        // Stage 3: lid opens, ring revealed
        setTimeout(() => {
          ringBoxWrap.classList.add('opened');
          playHeartbeat();

          // Stage 4: proposal text + buttons fade in
          setTimeout(() => {
            proposalTitle.classList.add('show');
            setTimeout(() => proposalMessage.classList.add('show'), 500);
            setTimeout(() => proposalButtons.classList.add('show'), 1000);
          }, 900);
        }, 900);
      }, 500);
    });
  }

  const finaleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !finaleIntroPlayed) {
        finaleIntroPlayed = true;
        playFinaleIntro();
      }
    });
  }, { threshold: 0.35 });
  finaleObserver.observe(proposalSection);

  // --- 9d. YES tapped: ring onto finger, fireworks, thousands of hearts, names ---
  function launchHeartFlood(durationMs) {
    const end = Date.now() + durationMs;
    (function tick() {
      launchHeartExplosion();
      spawnHeart(); spawnHeart(); spawnHeart();
      if (Date.now() < end) setTimeout(tick, 160);
    })();
  }

  yesBtn.addEventListener('click', (e) => {
    createRipple(e, yesBtn);

    // fade out the box + prompts, bring in the ring-on-finger moment
    ringBoxWrap.style.transition = 'opacity .6s ease';
    ringBoxWrap.style.opacity = '0';
    proposalTitle.classList.remove('show');
    proposalMessage.classList.remove('show');
    proposalButtons.classList.remove('show');

    setTimeout(() => {
      finaleHand.classList.add('show');
      requestAnimationFrame(() => finaleHand.classList.add('slide'));
      playHeartbeat();
    }, 500);

    setTimeout(() => {
      launchFireworks(8);
      launchHeartFlood(4500);
      launchConfetti(160);
    }, 900);

    setTimeout(() => {
      celebrationSection.classList.add('show');
      celebrationSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => celebrationSection.classList.add('reveal'), 300);
    }, 2600);
  });

  hugBtn.addEventListener('click', (e) => {
    createRipple(e, hugBtn);
    hugOverlay.classList.add('show');
  });
  hugCloseBtn.addEventListener('click', () => {
    hugOverlay.classList.remove('show');
  });
  hugOverlay.addEventListener('click', (e) => {
    if (e.target === hugOverlay) hugOverlay.classList.remove('show');
  });

  /* ---------------------------------------------------------
     10. BUTTON RIPPLE EFFECT
  --------------------------------------------------------- */
  function createRipple(e, button) {
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  }
  document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', (e) => createRipple(e, btn));
  });

  /* ---------------------------------------------------------
     11. FX CANVAS — Confetti, Fireworks, Heart Explosion
  --------------------------------------------------------- */
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxParticles = [];

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resizeFx();
  window.addEventListener('resize', debounce(resizeFx, 300));

  function fxLoop() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity || 0;
      p.life -= 1;
      p.rotation = (p.rotation || 0) + (p.vr || 0);

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(p.life / p.maxLife, 0);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rotation);

      if (p.type === 'confetti') {
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
      } else if (p.type === 'spark') {
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.shadowColor = p.color;
        fxCtx.shadowBlur = 10;
        fxCtx.fill();
      } else if (p.type === 'heart') {
        drawHeartPath(fxCtx, p.size);
        fxCtx.fillStyle = p.color;
        fxCtx.shadowColor = p.color;
        fxCtx.shadowBlur = 12;
        fxCtx.fill();
      }
      fxCtx.restore();
    });
    fxParticles = fxParticles.filter(p => p.life > 0 && p.y < fxCanvas.height + 50);
    requestAnimationFrame(fxLoop);
  }
  fxLoop();

  function drawHeartPath(ctx, size) {
    const s = size / 16;
    ctx.beginPath();
    ctx.moveTo(0, 4 * s);
    ctx.bezierCurveTo(-8 * s, -4 * s, -16 * s, 6 * s, 0, 14 * s);
    ctx.bezierCurveTo(16 * s, 6 * s, 8 * s, -4 * s, 0, 4 * s);
    ctx.closePath();
  }

  const palette = ['#ff2d95', '#ff5ebc', '#ff4db8', '#ff87d6', '#ffffff'];

  function launchConfetti(count) {
    for (let i = 0; i < count; i++) {
      fxParticles.push({
        type: 'confetti',
        x: Math.random() * fxCanvas.width,
        y: -20 - Math.random() * 100,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 2 + 2,
        gravity: 0.04,
        size: Math.random() * 8 + 5,
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 260,
        maxLife: 260
      });
    }
  }

  function launchFireworks(bursts) {
    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        const cx = Math.random() * fxCanvas.width * 0.7 + fxCanvas.width * 0.15;
        const cy = Math.random() * fxCanvas.height * 0.4 + fxCanvas.height * 0.1;
        const count = 40;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          const speed = Math.random() * 4 + 2;
          fxParticles.push({
            type: 'spark',
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.03,
            size: Math.random() * 2.5 + 1.5,
            color: palette[Math.floor(Math.random() * palette.length)],
            life: 70,
            maxLife: 70
          });
        }
      }, b * 350);
    }
  }

  function launchHeartExplosion() {
    const cx = fxCanvas.width / 2;
    const cy = fxCanvas.height / 2;
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      fxParticles.push({
        type: 'heart',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        gravity: 0.05,
        size: Math.random() * 10 + 8,
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 130,
        maxLife: 130
      });
    }
  }

  /* ---------------------------------------------------------
     12. MUSIC PLAY / PAUSE (auto-starts on load)
  --------------------------------------------------------- */
  const musicToggle = document.getElementById('music-toggle');
  const musicIconPlay = document.getElementById('music-icon-play');
  const musicIconPause = document.getElementById('music-icon-pause');
  let musicPlaying = false;

  function setMusicUIPlaying(isPlaying) {
    musicPlaying = isPlaying;
    musicIconPlay.style.display = isPlaying ? 'none' : 'block';
    musicIconPause.style.display = isPlaying ? 'block' : 'none';
  }

  function attemptMusicAutoplay() {
    bgMusic.volume = 0.5;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setMusicUIPlaying(true))
        .catch(() => {
          // Most browsers block autoplay with sound until the visitor
          // interacts with the page — start the instant that happens.
          const startOnFirstInteraction = () => {
            bgMusic.play().then(() => setMusicUIPlaying(true)).catch(() => {});
          };
          ['click', 'touchstart', 'keydown', 'scroll'].forEach(evt => {
            window.addEventListener(evt, startOnFirstInteraction, { once: true, passive: true });
          });
        });
    }
  }

  musicToggle.addEventListener('click', () => {
    if (!musicPlaying) {
      bgMusic.volume = 0.5;
      bgMusic.play().then(() => setMusicUIPlaying(true)).catch(() => { /* file may be missing until user adds song.mp3 */ });
    } else {
      bgMusic.pause();
      setMusicUIPlaying(false);
    }
  });

  /* ---------------------------------------------------------
     13. CONTINUE BUTTONS — one per section, click through to the end
  --------------------------------------------------------- */
  function getNavTargets() {
    // footer is included as the final stop; hidden sections (celebration,
    // before it's revealed) are skipped until they become visible.
    return Array.from(document.querySelectorAll('main .section, .footer'))
      .filter(el => el.offsetParent !== null || el === document.querySelector('.footer'));
  }

  function goToNextSection(fromButton) {
    const currentSection = fromButton.closest('.section');
    const targets = getNavTargets();
    const idx = targets.indexOf(currentSection);
    const next = targets[idx + 1];
    if (next) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('.continue-inline').forEach(btn => {
    btn.addEventListener('click', () => goToNextSection(btn));
  });

  /* ---------------------------------------------------------
     14. UTIL
  --------------------------------------------------------- */
  function debounce(fn, delay) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), delay);
    };
  }

});

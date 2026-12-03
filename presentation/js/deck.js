/* ============================================================
   PALATO ENERGY · engine da apresentação
   Navegação, sumário, notas, cronômetro com orçamento e
   visão do apresentador em segunda janela.
   ============================================================ */
(function () {
  "use strict";

  var DESIGN_W = 1280;
  var DESIGN_H = 720;
  var AVATARS = {
    "Eduardo": "EP",
    "Eliezir": "EM",
    "Henrique": "HC",
    "Raphael": "RS",
    "Bruno": "BL",
    "Henrique & Bruno": "HB",
    "Equipe": "EQ"
  };

  var stage = document.getElementById("stage");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var counter = document.getElementById("counter");
  var progressFill = document.getElementById("progress-fill");
  var sectionTag = document.getElementById("section-tag");
  var presenterName = document.getElementById("presenter-name");
  var presenterRole = document.getElementById("presenter-role");
  var presenterAvatar = document.getElementById("presenter-avatar");
  var timerEl = document.getElementById("timer");
  var pauseBtn = document.getElementById("pause-btn");
  var presenterBtn = document.getElementById("presenter-btn");
  var hint = document.getElementById("hint");

  var toc = document.getElementById("toc");
  var tocList = document.getElementById("toc-list");
  var notes = document.getElementById("notes");
  var notesTitle = document.getElementById("notes-title");
  var notesPresenter = document.getElementById("notes-presenter");
  var notesTime = document.getElementById("notes-time");
  var notesText = document.getElementById("notes-text");
  var notesElapsed = document.getElementById("notes-elapsed");

  var index = 0;
  var tocOpen = false;
  var notesOpen = false;
  var presenterWin = null;
  var hintTimer = null;

  /* ---------------- tempo ---------------- */
  function toSeconds(value) {
    var parts = String(value || "0:00").split(":");
    return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
  }
  var durations = slides.map(function (slide) { return toSeconds(slide.dataset.time); });
  var totalPlanned = durations.reduce(function (a, b) { return a + b; }, 0);

  var elapsed = 0;
  var running = false;
  var startedAt = 0;
  var tick = null;
  var lastPost = 0;

  function currentElapsed() {
    var value = elapsed + (running ? (Date.now() - startedAt) / 1000 : 0);
    return Math.floor(value);
  }
  function plannedSoFar() {
    return durations.slice(0, index + 1).reduce(function (a, b) { return a + b; }, 0);
  }
  function format(seconds) {
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function paintTimer() {
    var elapsedNow = currentElapsed();
    var target = plannedSoFar();
    var ratio = target ? elapsedNow / target : 0;
    timerEl.innerHTML = format(elapsedNow) + " <em>/ " + format(target) + "</em>";
    timerEl.classList.remove("warn", "over", "paused");
    if (!running && elapsedNow > 0) timerEl.classList.add("paused");
    else if (ratio > 1) timerEl.classList.add("over");
    else if (ratio > 0.9) timerEl.classList.add("warn");
    notesElapsed.textContent = format(elapsedNow) + " / " + format(target);
    if (pauseBtn) {
      var use = pauseBtn.querySelector("use");
      if (use) use.setAttribute("href", running ? "#i-pause" : "#i-play");
      pauseBtn.setAttribute("aria-label", running ? "Pausar cronômetro" : "Retomar cronômetro");
    }
  }
  function startTimer() {
    if (running) return;
    startedAt = Date.now();
    running = true;
    if (!tick) tick = window.setInterval(function () {
      paintTimer();
      if (Date.now() - lastPost > 900) postState();
    }, 250);
    paintTimer();
  }
  function pauseTimer() {
    if (running) {
      elapsed += (Date.now() - startedAt) / 1000;
      running = false;
    } else {
      startTimer();
    }
    paintTimer();
    postState();
  }
  function resetTimer() {
    elapsed = 0;
    running = false;
    startedAt = 0;
    paintTimer();
    postState();
  }

  /* ---------------- escala ---------------- */
  function fit() {
    var scale = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
    stage.style.transform = "scale(" + scale + ")";
  }

  /* ---------------- render ---------------- */
  function render() {
    stage.classList.toggle("cover-mode", index === 0);
    slides.forEach(function (slide, i) {
      var active = i === index;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
      if (active) {
        var corner = slide.querySelector(".corner-num");
        if (corner) corner.textContent = String(i + 1).padStart(2, "0");
      }
    });

    var slide = slides[index];
    var who = slide.dataset.presenter || "Equipe";
    var role = slide.dataset.role || "apresentação";
    counter.textContent = String(index + 1).padStart(2, "0") + " / " + slides.length;
    progressFill.style.width = ((index + 1) / slides.length * 100).toFixed(2) + "%";
    sectionTag.textContent = slide.dataset.tag || "Apresentação";
    presenterName.textContent = who;
    presenterRole.textContent = role;
    presenterAvatar.textContent = AVATARS[who] || "PE";

    var buttons = tocList.querySelectorAll("button");
    Array.prototype.forEach.call(buttons, function (button, i) {
      button.classList.toggle("current", i === index);
      button.setAttribute("aria-current", i === index ? "true" : "false");
    });

    notesTitle.textContent = slide.dataset.title || "Slide " + (index + 1);
    notesPresenter.textContent = who;
    notesTime.textContent = slide.dataset.time || "";
    notesText.textContent = slide.dataset.notes || "Sem notas para este slide.";

    if (index > 0) hideHint();
    paintTimer();
    postState();

    if (window.location.hash !== "#" + (index + 1)) {
      history.replaceState(null, "", "#" + (index + 1));
    }
  }

  function go(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    render();
    startTimer();
    hideHint();
  }
  function next() {
    if (tocOpen) closeToc();
    if (notesOpen) closeNotes();
    go(index + 1);
  }
  function prev() { go(index - 1); }

  /* ---------------- overlays ---------------- */
  function openToc() {
    tocOpen = true;
    toc.classList.add("open");
    toc.setAttribute("aria-hidden", "false");
    closeNotes();
  }
  function closeToc() {
    tocOpen = false;
    toc.classList.remove("open");
    toc.setAttribute("aria-hidden", "true");
  }
  function toggleToc() { tocOpen ? closeToc() : openToc(); }

  function openNotes() {
    notesOpen = true;
    notes.classList.add("open");
    notes.setAttribute("aria-hidden", "false");
    closeToc();
  }
  function closeNotes() {
    notesOpen = false;
    notes.classList.remove("open");
    notes.setAttribute("aria-hidden", "true");
  }
  function toggleNotes() { notesOpen ? closeNotes() : openNotes(); }

  function hideHint() {
    if (hint) {
      hint.classList.add("hide");
      hint.setAttribute("aria-hidden", "true");
    }
    if (hintTimer) { window.clearTimeout(hintTimer); hintTimer = null; }
  }

  /* ---------------- visão do apresentador ---------------- */
  function nextTitle() {
    if (index >= slides.length - 1) return "Fim da apresentação";
    var nextSlide = slides[index + 1];
    return nextSlide.dataset.title + " · " + (nextSlide.dataset.presenter || "Equipe");
  }
  function statePayload() {
    var slide = slides[index];
    return {
      type: "state",
      index: index,
      total: slides.length,
      title: slide.dataset.title || "",
      presenter: slide.dataset.presenter || "Equipe",
      role: slide.dataset.role || "",
      notes: slide.dataset.notes || "",
      next: nextTitle(),
      elapsed: currentElapsed(),
      planned: plannedSoFar(),
      totalPlanned: totalPlanned,
      paused: !running
    };
  }
  function postState() {
    if (!presenterWin || presenterWin.closed) return;
    lastPost = Date.now();
    try { presenterWin.postMessage(statePayload(), "*"); } catch (e) { /* janela fechada */ }
  }
  function openPresenter() {
    if (presenterWin && !presenterWin.closed) {
      presenterWin.focus();
      postState();
      return;
    }
    presenterWin = window.open(
      "presenter.html",
      "palatoPresenter",
      "width=1000,height=760,menubar=no,toolbar=no,location=no,status=no"
    );
    if (!presenterWin) {
      window.alert("O navegador bloqueou a segunda janela. Libere pop-ups para este arquivo e tente novamente.");
      return;
    }
    window.setTimeout(postState, 500);
  }
  window.addEventListener("message", function (event) {
    var data = event.data || {};
    if (data.type === "ready") { postState(); return; }
    if (data.type !== "cmd") return;
    if (data.action === "next") next();
    else if (data.action === "prev") prev();
    else if (data.action === "pause") pauseTimer();
    else if (data.action === "reset") resetTimer();
    else if (data.action === "goto") go(parseInt(data.index, 10) || 0);
    else if (data.action === "open-notes") openNotes();
  });

  /* ---------------- sumário ---------------- */
  slides.forEach(function (slide, i) {
    var item = document.createElement("li");
    var button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Ir para o slide " + (i + 1) + ": " + (slide.dataset.title || ""));
    button.innerHTML =
      '<span class="toc-num">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<span class="toc-title">' + (slide.dataset.title || "Slide " + (i + 1)) + "</span>" +
      '<span class="toc-presenter">' + (slide.dataset.presenter || "Equipe") + "</span>" +
      '<span class="toc-time">' + (slide.dataset.time || "") + "</span>";
    button.addEventListener("click", function () { go(i); closeToc(); });
    item.appendChild(button);
    tocList.appendChild(item);
  });

  document.querySelectorAll("[data-goto]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = parseInt(button.dataset.goto, 10);
      if (!isNaN(target)) go(target - 1);
    });
  });

  /* ---------------- teclado ---------------- */
  document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var key = event.key;
    if (key === "ArrowRight" || key === " " || key === "PageDown" || key === "ArrowDown") {
      event.preventDefault();
      if (tocOpen) { closeToc(); return; }
      next();
    } else if (key === "ArrowLeft" || key === "PageUp" || key === "ArrowUp") {
      event.preventDefault();
      if (tocOpen) { closeToc(); return; }
      prev();
    } else if (key === "Home") {
      event.preventDefault(); go(0);
    } else if (key === "End") {
      event.preventDefault(); go(slides.length - 1);
    } else if (key === "t" || key === "T") {
      event.preventDefault(); toggleToc();
    } else if (key === "n" || key === "N") {
      event.preventDefault(); toggleNotes();
    } else if (key === "p" || key === "P") {
      event.preventDefault(); pauseTimer();
    } else if (key === "v" || key === "V") {
      event.preventDefault(); openPresenter();
    } else if (key === "f" || key === "F") {
      event.preventDefault();
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
      else document.exitFullscreen().catch(function () {});
    } else if (key === "r" || key === "R") {
      resetTimer();
    } else if (key === "Escape") {
      closeToc(); closeNotes();
    }
  });

  document.querySelectorAll("[data-close]").forEach(function (button) {
    button.addEventListener("click", closeToc);
  });
  document.querySelectorAll("[data-close-notes]").forEach(function (button) {
    button.addEventListener("click", closeNotes);
  });
  toc.addEventListener("click", function (event) { if (event.target === toc) closeToc(); });
  if (pauseBtn) pauseBtn.addEventListener("click", pauseTimer);
  if (presenterBtn) presenterBtn.addEventListener("click", openPresenter);

  /* ---------------- toque / hash / boot ---------------- */
  var touchX = 0;
  window.addEventListener("touchstart", function (event) { touchX = event.changedTouches[0].clientX; }, { passive: true });
  window.addEventListener("touchend", function (event) {
    var dx = event.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); }
  }, { passive: true });

  window.addEventListener("hashchange", function () {
    var n = parseInt(window.location.hash.replace("#", ""), 10);
    if (n >= 1 && n <= slides.length && n - 1 !== index) go(n - 1);
  });
  window.addEventListener("resize", fit);
  document.addEventListener("pointerdown", function () { hideHint(); }, { once: true });

  var hash = parseInt(window.location.hash.replace("#", ""), 10);
  if (hash >= 1 && hash <= slides.length) index = hash - 1;
  fit();
  render();
  hintTimer = window.setTimeout(hideHint, 4500);
})();

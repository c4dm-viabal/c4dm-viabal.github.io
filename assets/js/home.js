// Home page: loads the 3D ear only when it scrolls into view, sways it gently until the
// visitor touches it, and plays the headphone demo only when asked. Plain ES5 on purpose.
(function () {
  var stage = document.getElementById("vb-ear-stage");
  var mv = document.getElementById("vb-ear");
  var hint = document.getElementById("vb-ear-hint");
  if (stage && mv) {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var touched = false,
      visible = false,
      started = false,
      t0 = null;
    var start = function () {
      if (started) return;
      started = true;
      var s = document.createElement("script");
      s.type = "module";
      s.src = window.VIABAL_MODEL_VIEWER;
      document.head.appendChild(s);
      mv.setAttribute("src", mv.getAttribute("data-src"));
    };
    mv.addEventListener("load", function () {
      stage.classList.add("vb-loaded");
      setTimeout(function () {
        hint.classList.add("vb-gone");
      }, 6000);
    });
    var frame = function (t) {
      if (!touched && visible && !still && mv.loaded) {
        if (t0 === null) t0 = t;
        var a = 22 * Math.sin((((t - t0) / 1000) * 2 * Math.PI) / 10);
        mv.cameraOrbit = a.toFixed(2) + "deg 85deg auto";
      }
      requestAnimationFrame(frame);
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (e) {
          visible = e[0].isIntersecting;
          if (e[0].isIntersecting || e[0].intersectionRatio > 0) start();
        },
        { rootMargin: "300px 0px" }
      );
      io.observe(stage);
    } else {
      start();
      visible = true;
    }
    requestAnimationFrame(frame);
    mv.addEventListener("pointerdown", function () {
      touched = true;
      hint.classList.add("vb-gone");
    });
  }

  var btn = document.getElementById("vb-listen-btn");
  var au = document.getElementById("vb-listen-audio");
  var bar = document.getElementById("vb-listen-prog");
  if (btn && au) {
    btn.addEventListener("click", function () {
      if (au.paused) {
        var p = au.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        au.pause();
      }
    });
    au.addEventListener("play", function () {
      btn.classList.add("vb-playing");
      btn.setAttribute("aria-label", "Pause the spatial audio demo");
    });
    au.addEventListener("pause", function () {
      btn.classList.remove("vb-playing");
      btn.setAttribute("aria-label", "Play the spatial audio demo");
    });
    au.addEventListener("ended", function () {
      au.currentTime = 0;
      bar.style.width = "0";
    });
    au.addEventListener("timeupdate", function () {
      if (au.duration) bar.style.width = (100 * au.currentTime) / au.duration + "%";
    });
  }
})();

/* Neustadter Kompanie – dezenter Weihnachts-Schneefall 2026.
   Sichtbar: 03.12.2026 bis einschliesslich 28.12.2026 (Europe/Berlin).
   Nicht interaktiv, keine externen Dienste, keine Cookies oder Nutzerdaten. */
(function () {
  "use strict";

  var start = Date.parse("2026-12-03T00:00:00+01:00");
  var end = Date.parse("2026-12-29T00:00:00+01:00");
  var current = Date.now();
  if (current < start || current >= end) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion && reducedMotion.matches) return;
  if (!document.body || document.getElementById("nk-snowfall-2026")) return;

  var css = document.createElement("style");
  css.id = "nk-snowfall-2026-style";
  css.textContent = [
    "#nk-snowfall-2026{position:absolute!important;top:0!important;left:0!important;",
    "width:100%!important;margin:0!important;pointer-events:none!important;",
    "overflow:hidden;z-index:60;contain:layout style paint}",
    "#nk-snowfall-2026 .nk-snowflake{position:absolute;top:var(--nk-top);left:var(--nk-left);",
      "color:rgba(255,255,255,.87);font-family:Georgia,serif;font-weight:400;",
      "font-size:var(--nk-size);line-height:1;text-shadow:0 1px 3px rgba(12,48,39,.33);",
      "opacity:0;user-select:none;will-change:transform;",
      "animation:nk-snowfall-fall var(--nk-duration) linear var(--nk-delay) infinite}",
    "@keyframes nk-snowfall-fall{0%{transform:translate3d(0,-24px,0) rotate(0deg);opacity:0}",
      "12%{opacity:var(--nk-opacity)}85%{opacity:var(--nk-opacity)}",
      "100%{transform:translate3d(var(--nk-drift),var(--nk-travel),0) rotate(var(--nk-spin));opacity:0}}",
    "html.nk-snowfall-paused #nk-snowfall-2026 .nk-snowflake{animation-play-state:paused}",
    "@media(prefers-reduced-motion:reduce){#nk-snowfall-2026{display:none!important}}"
  ].join("");
  var overlay = document.createElement("div");
  overlay.id = "nk-snowfall-2026";
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("role", "presentation");
  var mobile = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
  var viewportHeight = Math.max(400, window.innerHeight || 800);
  var pageHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, viewportHeight);
  /* Flocken auf die ganze Seite verteilen statt nur auf das sichtbare Fenster. */
  var count = Math.min(mobile ? 160 : 280,
    Math.max(mobile ? 18 : 38,
      Math.ceil(pageHeight / viewportHeight * (mobile ? 18 : 38))));
  function between(min,max){return min+Math.random()*(max-min);}
  for (var i=0;i<count;i++){
    var flake=document.createElement("span");
    flake.className="nk-snowflake";
    flake.textContent=i%4===0?"❄":"•";
    flake.style.setProperty("--nk-left",between(1,99).toFixed(2)+"%");
    flake.style.setProperty("--nk-top",between(-viewportHeight*.25,pageHeight-30).toFixed(0)+"px");
    flake.style.setProperty("--nk-travel",between(viewportHeight*.8,viewportHeight*1.35).toFixed(0)+"px");
    flake.style.setProperty("--nk-size",between(mobile?11:13,mobile?17:22).toFixed(1)+"px");
    flake.style.setProperty("--nk-duration",between(14,29).toFixed(2)+"s");
    flake.style.setProperty("--nk-delay",(-between(0,30)).toFixed(2)+"s");
    flake.style.setProperty("--nk-opacity",between(.26,.64).toFixed(2));
    flake.style.setProperty("--nk-drift",between(-65,65).toFixed(1)+"px");
    flake.style.setProperty("--nk-spin",between(-60,60).toFixed(0)+"deg");
    overlay.appendChild(flake);
  }
  overlay.style.height=pageHeight+"px";
  document.head.appendChild(css);
  /* Im Seitenkoordinatensystem: Beim Scrollen ziehen die Flocken mit dem Inhalt vorbei. */
  document.body.appendChild(overlay);
  function refreshPageHeight(){
    if(!overlay.isConnected)return;
    var height=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,window.innerHeight);
    if(height>0&&Math.abs(height-parseFloat(overlay.style.height))>2)overlay.style.height=height+"px";
  }
  var observer=null;
  if(window.ResizeObserver){
    observer=new ResizeObserver(refreshPageHeight);
    observer.observe(document.body);
  }
  window.addEventListener("resize",refreshPageHeight);

  function updateVisibility(){
    if (Date.now()>=end){
      overlay.remove();
      css.remove();
      if(observer)observer.disconnect();
      window.removeEventListener("resize",refreshPageHeight);
      document.removeEventListener("visibilitychange",updateVisibility);
      return;
    }
    document.documentElement.classList.toggle("nk-snowfall-paused",document.hidden);
  }
  document.addEventListener("visibilitychange",updateVisibility);
  updateVisibility();

  /* Auch bei einer ueber Mitternacht offenen Seite endet der Effekt automatisch. */
  function checkDate(){
    if(!overlay.isConnected)return;
    updateVisibility();
    if(overlay.isConnected){
      window.setTimeout(checkDate,Math.min(end-Date.now(),24*60*60*1000));
    }
  }
  window.setTimeout(checkDate,Math.min(end-Date.now(),24*60*60*1000));
})();

(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(el) {
    el.classList.add("is-visible");
  }

  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach(show);
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        show(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach(function (el) {
    observer.observe(el);
  });
})();

// Turns each word of a link label (.ul) into two stacked copies, one letter per
// element: the regular word on top and an italic copy waiting below. On hover the
// letters roll up one after another and the italic copy rolls in. Working word by
// word lets long labels, like project titles, wrap onto several lines.
(function () {
  function copy(className, word, start) {
    const span = document.createElement("span");
    span.className = className;
    [...word].forEach((ch, i) => {
      const el = document.createElement("i");
      el.style.setProperty("--d", start + i);
      el.textContent = ch;
      span.appendChild(el);
    });
    return span;
  }

  document.querySelectorAll(".ul").forEach(ul => {
    const words = ul.textContent.trim().split(/\s+/);
    ul.textContent = "";
    let start = 0;
    words.forEach((word, i) => {
      const roll = document.createElement("span");
      roll.className = "roll";
      const back = copy("roll-b", word, start);
      back.setAttribute("aria-hidden", "true");
      roll.append(copy("roll-a", word, start), back);
      if (i) ul.append(" ");
      ul.append(roll);
      start += word.length;
    });
  });
})();

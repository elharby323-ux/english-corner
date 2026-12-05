/* كويز 9: Present Simple & Present Continuous - in-app quiz, loaded after data.js */
QUIZZES.push({ t: "كويز 9: Present Simple & Present Continuous", u: "" });
QUIZQ.push([
  ["She ___ in a hospital.", ["work", "works", "is working"], 1],
  ["Look! The baby ___ .", ["sleeps", "is sleeping", "sleep"], 1],
  ["I ___ his story.", ["don't believe", "am not believing", "not believe"], 0],
  ["___ you ___ to me right now?", ["Do / listen", "Are / listening", "Are / listen"], 1],
  ["Water ___ at 100 degrees.", ["boils", "is boiling", "boil"], 0],
  ["They usually ___ to the club on Fridays.", ["are going", "go", "goes"], 1],
  ["He ___ his keys!", ["always loses", "is always losing", "always lose"], 1],
  ["What ___ you ___ this evening?", ["do / do", "are / doing", "are / do"], 1],
  ["The train ___ at 7:00 every morning.", ["is leaving", "leave", "leaves"], 2],
  ["I ___ it's a good idea.", ["am thinking", "think", "thinks"], 1]
]);
/* The quiz route looks the id up in LESSONS first, and quiz 9 has no lesson of its own,
   so give that lookup a stand-in for quiz ids past the end of the lesson list. */
(function () {
  var find = Array.prototype.find;
  LESSONS.find = function (fn) {
    var hit = find.call(this, fn);
    if (hit) return hit;
    for (var id = this.length + 1; id <= QUIZZES.length; id++) {
      var stub = { id: id, hw: [], hwTitle: "", quiz: [] };
      if (fn(stub)) return stub;
    }
    return undefined;
  };
})();

/* quizzes list hardcodes "/5" in the best-score badge; quiz 9 has 10 questions */
(function () {
  const total = QUIZQ[8].length;
  const fix = () => {
    const b = document.querySelector('a[href*="#/qz/9"] .badge');
    if (b && /\/5$/.test(b.textContent)) b.textContent = b.textContent.replace(/\/5$/, '/' + total);
  };
  const app = document.getElementById('app');
  if (app) new MutationObserver(fix).observe(app, { childList: true, subtree: true });
  window.addEventListener('hashchange', () => setTimeout(fix, 0));
})();

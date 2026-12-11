(function () {
  var filters = document.querySelectorAll('.biz-filter');
  var cards = document.querySelectorAll('.biz-card');
  var sections = document.querySelectorAll('.biz-section');
  var empty = document.getElementById('biz-empty');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.dataset.filter;
      filters.forEach(function (b) {
        b.classList.remove('bg-surface', 'text-white', 'border-surface');
        b.classList.add('bg-white', 'text-text');
        b.setAttribute('aria-pressed', 'false');
      });
      this.classList.remove('bg-white', 'text-text');
      this.classList.add('bg-surface', 'text-white', 'border-surface');
      this.setAttribute('aria-pressed', 'true');
      var visible = 0;
      cards.forEach(function (card) {
        var show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      // Hide a section (e.g. National Business Members) when the filter leaves it empty
      sections.forEach(function (section) {
        var shown = Array.prototype.some.call(section.querySelectorAll('.biz-card'), function (card) {
          return card.style.display !== 'none';
        });
        section.hidden = !shown;
      });
      empty.hidden = visible !== 0;
    });
  });
})();

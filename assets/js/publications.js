(function () {
  var input = document.getElementById("pub-search");
  if (!input) return;
  var items = document.querySelectorAll(".pub-list .pub");
  input.addEventListener("input", function () {
    var query = input.value.trim().toLowerCase();
    Array.prototype.forEach.call(items, function (item) {
      var text = item.textContent.toLowerCase();
      var hide = query.length > 0 && text.indexOf(query) === -1;
      item.classList.toggle("is-search-hidden", hide);
    });
  });
})();

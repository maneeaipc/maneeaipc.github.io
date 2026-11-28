/* شخصيات مَنيـع — تُستخدم فقط في التفاعلات (النتائج، التغذية الراجعة، ملخصات الطلبات). المرجع: assets/img/characters/README.md */
(function () {
  var s = document.currentScript && document.currentScript.src || '';
  var base = s.replace(/js\/chars\.js.*$/, 'img/characters/');
  window.maneeChar = function (name, cls) {
    return '<img class="mchar ' + (cls || '') + '" src="' + base + name + '.webp" alt="" decoding="async">';
  };
})();

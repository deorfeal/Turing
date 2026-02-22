// ============================================================
// UI — мини-библиотека (без анимации)
// ============================================================

var UI = {
  show: function (el, display) {
    if (!el) return;
    el.style.display = display || "block";
  },

  hide: function (el, cb) {
    if (!el) return;
    el.style.display = "none";
    if (cb) cb();
  },

  setWindow: function (remove, add) {
    if (remove) {
      var toRemove = Array.isArray(remove) ? remove : [remove];
      toRemove.forEach(function (cls) {
        document.body.classList.remove(cls);
      });
    }
    if (add) document.body.classList.add(add);
  },
};

// Все возможные window-- классы
var ALL_WINDOWS = [
  "window--first",
  "window--theory",
  "window--theories",
  "window--test",
  "window--choice",
  "window--right",
  "window--wrong",
];

function clearAllWindows() {
  ALL_WINDOWS.forEach(function (cls) {
    document.body.classList.remove(cls);
  });
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ — скрываем все экраны через JS
// ============================================================

(function initScreens() {
  var hidden = [
    ".theory",
    ".conversation",
    ".choice",
    ".result",
    ".theories",
    ".messages",
    ".result-head",
  ];
  hidden.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.style.display = "none";
    });
  });
})();

// ============================================================
// ПЕРЕХОД НА ЭКРАН THEORY
// ============================================================

function showTheoryScreen() {
  clearAllWindows();
  document.body.classList.add("window--theory");

  // Останавливаем таймер игры если идёт
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  // Скидаємо стан theories
  if (theoriesWrap) theoriesWrap.style.display = "none";
  theoriesItems.forEach(function (item) { item.style.display = "none"; });
  if (theoryItemsWrap) theoryItemsWrap.style.display = "block";

  document.querySelectorAll(".conversation, .choice, .result, .result-head, .init").forEach(function (el) {
    UI.hide(el);
  });
  document.querySelectorAll(".theory").forEach(function (el) {
    UI.show(el, "block");
  });
}
// ============================================================
// РОУТИНГ — старт
// ============================================================

document.body.classList.add("window", "window--first");

// Клик куда угодно → theory
document.body.addEventListener("click", function handler() {
  document.querySelectorAll(".init").forEach(function (el) {
    UI.hide(el);
  });
  document.querySelectorAll(".theory").forEach(function (el) {
    UI.show(el, "block");
  });
  UI.setWindow("window--first", "window--theory");
  document.body.removeEventListener("click", handler);
});

// ============================================================
// THEORY-ITEMS ↔ THEORIES
// ============================================================

var theoryItemsWrap = document.querySelector(".theory-items");
var theoriesWrap = document.querySelector(".theories");
var theoryItems = document.querySelectorAll(".theory-item");
var theoriesItems = document.querySelectorAll(".theories-item");

if (theoryItemsWrap) theoryItemsWrap.style.display = "block";
if (theoriesWrap) theoriesWrap.style.display = "none";
theoriesItems.forEach(function (item) {
  item.style.display = "none";
});

function showTheories(targetIndex) {
  var target = theoriesItems[targetIndex];
  if (!target) return;

  UI.hide(theoryItemsWrap);
  theoriesItems.forEach(function (item) {
    item.style.display = "none";
  });
  UI.show(theoriesWrap, "flex");
  UI.show(target, "flex");

  document.body.classList.add("window--theories");
  updateTheoriesClip(target);
}

theoryItems.forEach(function (item, index) {
  item.addEventListener("click", function () {
    var targetIndex = theoryItems.length - 1 - index;
    showTheories(targetIndex);
  });
});

document
  .querySelectorAll(".theories-bottom__button--back")
  .forEach(function (btn) {
    btn.addEventListener("click", function () {
      UI.hide(theoriesWrap);
      theoriesItems.forEach(function (item) {
        item.style.display = "none";
      });
      document.body.classList.remove("window--theories");
      UI.show(theoryItemsWrap, "block");
    });
  });

// ============================================================
// THEORY → TEST
// ============================================================

document
  .querySelectorAll(".theory-about__button--start")
  .forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".theory").forEach(function (el) {
        UI.hide(el);
      });
      document.querySelectorAll(".init").forEach(function (el) {
        UI.hide(el);
      });
      UI.setWindow("window--theory", "window--test");
      document.querySelectorAll(".conversation").forEach(function (el) {
        UI.show(el, "block");
      });
    });
  });

// ============================================================
// НАВИГАЦИЯ НАЗАД / ДОМОЙ / LEARN
// ============================================================

// Назад → theory
document.querySelectorAll(".navigation-list__item--back").forEach(function (btn) {
  btn.addEventListener("click", function () {
    showTheoryScreen();
  });
});

// Домой → init + вешаем клик как при старте
document.querySelectorAll(".navigation-list__item--home").forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    clearAllWindows();
    document.body.classList.add("window", "window--first");

    if (theoriesWrap) theoriesWrap.style.display = "none";
    theoriesItems.forEach(function (item) { item.style.display = "none"; });
    if (theoryItemsWrap) theoryItemsWrap.style.display = "block";

    var chatEl = document.querySelector(".chat");
    if (chatEl) {
      chatEl.classList.remove("chat--active");
      var messages = chatEl.querySelector(".messages");
      var chatInit = chatEl.querySelector(".chat-init");
      if (messages) UI.hide(messages);
      if (chatInit) UI.show(chatInit, "flex");
    }

    document.querySelectorAll(".theory, .conversation, .choice, .result, .result-head").forEach(function (el) {
      UI.hide(el);
    });

    document.querySelectorAll(".init").forEach(function (el) {
      UI.show(el, "block");
    });

    // setTimeout чтобы текущий клик не сработал на body
    setTimeout(function () {
      document.body.addEventListener("click", function handler() {
        document.querySelectorAll(".init").forEach(function (el) { UI.hide(el); });
        document.querySelectorAll(".theory").forEach(function (el) { UI.show(el, "block"); });
        UI.setWindow("window--first", "window--theory");
        document.body.removeEventListener("click", handler);
      });
    }, 0);
  });
});

document
  .querySelectorAll(".result-bottom__button--learn")
  .forEach(function (btn) {
    btn.addEventListener("click", function () {
      showTheoryScreen();
    });
  });

// ============================================================
// ЧАТ — активация через 10 сек или отправку
// ============================================================

var chatObserver = new MutationObserver(function () {
  if (!document.body.classList.contains("window--test")) return;

  var chatEl = document.querySelector(".chat");
  var chatInput = document.querySelector(".chat-form__input");
  var chatBtn = document.querySelector(".chat-form__button");
  if (!chatEl) return;

  var messages = chatEl.querySelector(".messages");
  var chatInit = chatEl.querySelector(".chat-init");

  function activateChat() {
    if (chatEl.classList.contains("chat--active")) return;
    chatEl.classList.add("chat--active");
    clearTimeout(chatTimer);
    if (chatInit) UI.hide(chatInit);
    if (messages) UI.show(messages, "flex");
  }

  var chatTimer = setTimeout(activateChat, 10000);

  if (chatBtn) {
    chatBtn.addEventListener("click", function () {
      if (chatInput && chatInput.value.trim()) activateChat();
    });
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && chatInput.value.trim()) activateChat();
    });
  }

  chatObserver.disconnect();
});

chatObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});

// ============================================================
// ТАЙМЕР ИГРЫ
// ============================================================

var timerInterval = null;

function startGameTimer() {
  if (!document.querySelector(".timer")) return;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  var minutesEl = document.getElementById("minutes");
  var secondsEl = document.getElementById("seconds");
  var progressBar = document.getElementById("progressBar");
  var totalTime = 15;
  var remaining = totalTime;

  function updateTimer() {
    var minutes = Math.floor(remaining / 60);
    var seconds = remaining % 60;
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
    progressBar.style.width = (remaining / totalTime) * 100 + "%";

    if (remaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      document.querySelectorAll(".conversation").forEach(function (el) {
        UI.hide(el);
      });
      UI.setWindow("window--test", "window--choice");
      document.querySelectorAll(".choice").forEach(function (el) {
        UI.show(el, "block");
      });
    }
    remaining--;
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

var timerObserver = new MutationObserver(function () {
  if (document.body.classList.contains("window--test")) startGameTimer();
});

timerObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});

// ============================================================
// ВЫБОР ОТВЕТА
// ============================================================

// ⚠️ Менять здесь
var CORRECT_SEL = ".choice-item--human";
var WRONG_SEL = ".choice-item--ai";

function showResult(isRight) {
  document.querySelectorAll(".choice").forEach(function (el) {
    UI.hide(el);
  });
  UI.setWindow("window--choice", isRight ? "window--right" : "window--wrong");
  document.querySelectorAll(".result").forEach(function (el) {
    UI.show(el, "block");
  });
  var headSel = isRight ? ".result-head--right" : ".result-head--wrong";
  document.querySelectorAll(headSel).forEach(function (el) {
    UI.show(el, "flex");
  });
}

var choiceObserver = new MutationObserver(function () {
  if (!document.body.classList.contains("window--choice")) return;

  var correctEl = document.querySelector(CORRECT_SEL);
  var wrongEl = document.querySelector(WRONG_SEL);

  if (correctEl)
    correctEl.addEventListener("click", function () {
      showResult(true);
    });
  if (wrongEl)
    wrongEl.addEventListener("click", function () {
      showResult(false);
    });

  choiceObserver.disconnect();
});

choiceObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});

// ============================================================
// ПОПАПЫ (jQuery)
// ============================================================

$(function () {
  var $popup = $(".popup");
  var $popups = { back: $(".popup--back"), retry: $(".popup--retry") };
  var retryTimer = null;

  function showPopup($p) {
    $p.addClass("popup--active").fadeIn(250);
    $("body").addClass("body--popup");
  }

  function hidePopup($p) {
    $p.removeClass("popup--active").fadeOut(250);
    $("body").removeClass("body--popup");
  }

  function clearRetryTimer() {
    if (retryTimer) {
      clearInterval(retryTimer);
      retryTimer = null;
    }
  }

  function goToTest() {
    document.querySelectorAll(".result, .result-head").forEach(function (el) {
      UI.hide(el);
    });
    clearAllWindows();
    document.body.classList.add("window--test");
    document.querySelectorAll(".conversation").forEach(function (el) {
      UI.show(el, "block");
    });
  }

  function startRetryTimer() {
    var secs = 15;
    var $span = $popups.retry.find(".popup__text span");
    $span.text(secs + " секунд");

    retryTimer = setInterval(function () {
      secs--;
      $span.text(secs + " секунд");
      if (secs <= 0) {
        clearInterval(retryTimer);
        retryTimer = null;
        hidePopup($popups.retry);
        goToTest();
      }
    }, 1000);
  }

  $(".result-bottom__button--retry").click(function (e) {
    e.stopPropagation();
    e.preventDefault();
    showPopup($popups.retry);
    startRetryTimer();
  });

  $(".result-bottom__button--end").click(function (e) {
    e.stopPropagation();
    e.preventDefault();
    showPopup($popups.back);
  });

  $(".popup__button--retry").click(function (e) {
    e.stopPropagation();
    e.preventDefault();
    clearRetryTimer();
    hidePopup($popups.retry);
    goToTest();
  });

  $(".popup__button--home").click(function (e) {
    e.stopPropagation();
    e.preventDefault();
    hidePopup($popups.back);
    showTheoryScreen();
  });

  $(".cls").click(function (e) {
    e.stopPropagation();
    e.preventDefault();
    clearRetryTimer();
    hidePopup($popup);
  });

  $(document).click(function (e) {
    $.each($popups, function (key, $p) {
      if ($p.hasClass("popup--active")) {
        var $inner = $p.find(".popup__inner");
        if (!$inner.is(e.target) && $inner.has(e.target).length === 0) {
          clearRetryTimer();
          hidePopup($p);
        }
      }
    });
  });
});

// ============================================================
// ДИНАМИЧЕСКИЙ СРЕЗ — утилиты (ИСПРАВЛЕННЫЙ ДЛЯ REM)
// ============================================================

// Получаем масштаб: сколько "референсных" px (rem) в одном реальном px
function getRemScale() {
  // На базе 1920px референса: 1rem = 0.045209vw = 0.868vw... 
  // Проще: получаем computed размер html font-size и делим на ожидаемое при 1920px
  var htmlFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  // При 1920px: 1920 * 0.045209 / 100 = 86.8px для 1rem? Нет, vw от viewport
  // На 1920px: 0.045209vw = 0.045209 * 1920 / 100 = 0.868px? 
  // Подождите, 0.045209vw это 0.045209% от viewport width
  
  // Правильнее: при 1920px 1rem должен быть таким, чтобы 1032rem = реальные пиксели пропорционально
  // На самом деле: css font-size: 0.045209vw означает что при 1920px: 0.045209 * 1920 / 100 = 0.868px?
  // Нет, vw уже в процентах: 1vw = 1% = 19.2px при 1920px. 0.045209 * 19.2 = 0.868px
  
  // Стоп, это слишком мало. Скорее всего у вас 0.045209vw это для масштабирования от 1920px
  // где 1032px на 1920px должно стать 1032rem
  
  // Правильная логика: мы должны переводить экранные пиксели в "референсные" единицы viewBox
  // Референс: при 1920px ширина, 1032rem = 1032 * (1920 * 0.045209 / 100) = 1032 * 0.868 = 896px?
  
  // Проще всего: измеряем реальный размер SVG и делим на viewBox width
  return null; // Будем вычислять динамически для каждого элемента
}

// Получаем масштаб конкретного SVG элемента (референсные единицы / пиксели)
function getSvgScale(svgElement, viewBoxWidth) {
  if (!svgElement) return 1;
  var rect = svgElement.getBoundingClientRect();
  if (rect.width === 0) return 1;
  return viewBoxWidth / rect.width; // сколько "референсных" единиц в 1px
}

function getFontHeightUtil(el) {
  var s = window.getComputedStyle(el);
  // Теперь line-height и font-size приходят в rem, но getComputedStyle возвращает пиксели
  // Нам нужно вернуть значение в референсных единицах (как в viewBox)
  var lineHeight = parseFloat(s.lineHeight);
  var fontSize = parseFloat(s.fontSize);
  
  // Получаем масштаб текущего контейнера
  // Ищем ближайший SVG для определения масштаба, или используем глобальный
  var container = el.closest('.theory-item, .theories-item');
  var scale = 1;
  
  if (container) {
    var svg = container.querySelector('.theory-item__green-svg, .theories-bottom__svg');
    var viewBoxW = container.classList.contains('theory-item') ? 1032 : 1032;
    if (svg) {
      scale = getSvgScale(svg, viewBoxW);
    }
  }
  
  // Конвертируем пиксели в референсные единицы
  var pxHeight = lineHeight || (fontSize * 1.6);
  return pxHeight * scale;
}

function getFirstLineWidthUtil(el) {
  var textNode = null;
  el.childNodes.forEach(function (n) {
    if (!textNode && n.nodeType === 3 && n.textContent.trim()) textNode = n;
  });
  if (!textNode) return 200;

  var range = document.createRange();
  var elTop = el.getBoundingClientRect().top;
  
  // Получаем масштаб
  var container = el.closest('.theory-item, .theories-item');
  var scale = 1;
  var viewBoxW = 1032;
  
  if (container) {
    var svg = container.querySelector('.theory-item__green-svg, .theories-bottom__svg');
    if (svg) {
      scale = getSvgScale(svg, viewBoxW);
    }
  }
  
  // lineHeight в пикселях, конвертируем в референсные единицы
  var s = window.getComputedStyle(el);
  var lineH_px = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.6;
  var lineH = lineH_px * scale;
  
  var text = textNode.textContent;
  var lastW = 0;

  for (var i = 1; i <= text.length; i++) {
    range.setStart(textNode, 0);
    range.setEnd(textNode, i);
    var r = range.getBoundingClientRect();
    // Конвертируем пиксели в референсные единицы
    var relBottom = (r.bottom - elTop) * scale;
    var relWidth = r.width * scale;
    
    if (relBottom > lineH * 1.5) {
      range.setEnd(textNode, i - 1);
      var prevR = range.getBoundingClientRect();
      return prevR.width * scale;
    }
    lastW = relWidth;
  }
  return lastW;
}

function buildClip(
  titleEl,
  bgFill,
  poly,
  W, // viewBox width (референсные единицы, например 1032)
  H, // viewBox height (референсные единицы, например 191 или 295)
  CUT_OFFSET,
  STEP1,
  STEP2,
  CUT_Y1,
  CUT_Y2,
) {
  requestAnimationFrame(function () {
    // Получаем реальные пиксельные размеры bgFill для позиционирования
    var bgRect = bgFill.getBoundingClientRect();
    var titleRect = titleEl.getBoundingClientRect();
    
    // Масштаб: референсные единицы / пиксели
    var scale = W / bgRect.width;
    
    // textEndX в пикселях относительно bgFill, конвертируем в референсные
    var textEndX_px = titleRect.left - bgRect.left + (getFirstLineWidthUtil(titleEl) / scale);
    var textEndX = textEndX_px * scale;
    
    // CUT_OFFSET и другие параметры уже в референсных единицах (они заданы в коде как числа)
    // Но нам нужно их скорректировать под масштаб? Нет, они должны масштабироваться через rem в CSS
    // Проблема: CUT_OFFSET=30 это 30rem или 30px? В вашем коде это явно числа без единиц измерения
    
    // Пересчитываем: если CUT_OFFSET задан как "30" и подразумевалось 30px при 1920px,
    // то при rem-системе это должно быть 30rem, но в JS мы работаем с референсной системой
    
    // Проверяем: при 1920px, 30rem = 30 * 0.868 = 26px? Это неправильно.
    // Скорее всего ваши константы (30, 28, 35, 70) подразумевались в px при 1920px референсе
    
    // Нам нужно конвертировать эти "референсные px" в текущие референсные единицы
    // Но поскольку вся система rem масштабируется пропорционально, мы можем оставить их как есть
    // и просто использовать scale для перевода измерений текста
    
    var cutX = textEndX + CUT_OFFSET;
    cutX = Math.max(cutX, W * 0.15);
    cutX = Math.min(cutX, W - STEP1 - STEP2 - 20);

    var x1 = cutX,
      x2 = cutX + STEP1,
      x3 = cutX + STEP1 + STEP2;
    var pts = [
      [0, 0],
      [x1, 0],
      [x2, CUT_Y1],
      [x3, CUT_Y2],
      [W, CUT_Y2],
      [W, H],
      [0, H],
    ];

    // clipPath в процентах от размеров bgFill (который масштабируется через CSS)
    bgFill.style.clipPath =
      "polygon(" +
      pts
        .map(function (p) {
          return (
            ((p[0] / W) * 100).toFixed(2) +
            "% " +
            ((p[1] / H) * 100).toFixed(2) +
            "%"
          );
        })
        .join(", ") +
      ")";

    // SVG polygon в референсных координатах viewBox
    poly.setAttribute(
      "points",
      pts
        .map(function (p) {
          return p.join(",");
        })
        .join(" "),
    );
  });
}

// theories-item (H:191)
function updateTheoriesClip(item) {
  var bgFill = item.querySelector(".theories-bottom__bg-fill");
  var poly = item.querySelector(".theories-bottom__svg polygon");
  var title = item.querySelector(".theories-bottom__title");
  if (!bgFill || !poly || !title) return;
  
  // Размеры viewBox для theories-bottom
  var W = 1032; // viewBox width
  var H = 191;  // viewBox height
  
  // Параметры среза (в референсных единицах viewBox)
  buildClip(title, bgFill, poly, W, H, 30, 28, 28, 35, 70);
}

function runTheoriesClip() {
  document.querySelectorAll(".theories-item").forEach(function (item) {
    updateTheoriesClip(item);
  });
}

// theory-item (H:295)
function updateTheoryClip(item) {
  var greenFill = item.querySelector(".theory-item__green-fill");
  var greenPoly = item.querySelector(".theory-item__green-svg polygon");
  var title = item.querySelector(".theory-item__title");
  if (!greenFill || !greenPoly || !title) return;
  
  // Размеры viewBox для theory-item  
  var W = 1032; // viewBox width
  var H = 295;  // viewBox height
  
  buildClip(title, greenFill, greenPoly, W, H, 30, 28, 28, 35, 70);
}

function runTheoryClip() {
  document.querySelectorAll(".theory-item").forEach(function (item) {
    updateTheoryClip(item);
  });
}

// Наблюдатель + resize
var clipObserver = new MutationObserver(function () {
  if (document.body.classList.contains("window--theory")) runTheoryClip();
  if (document.body.classList.contains("window--theories")) runTheoriesClip();
});

clipObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});

window.addEventListener("resize", function () {
  if (document.body.classList.contains("window--theory")) runTheoryClip();
  if (document.body.classList.contains("window--theories")) runTheoriesClip();
});

document.fonts.ready.then(function () {
  runTheoryClip();
  runTheoriesClip();
});
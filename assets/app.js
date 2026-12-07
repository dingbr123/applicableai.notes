(function () {
  "use strict";

  var articles = window.AAN_ARTICLES || [];
  var categories = window.AAN_CATEGORIES || {};
  var articleById = Object.fromEntries(articles.map(function (article) {
    return [article.id, article];
  }));
  var activeFilter = "all";
  var selectedSearchIndex = 0;
  var searchItems = [];
  var toastTimer;

  var articleGrid = document.getElementById("article-grid");
  var emptyState = document.getElementById("empty-state");
  var homeView = document.getElementById("home-view");
  var articleView = document.getElementById("article-view");
  var articleBody = document.getElementById("article-body");
  var searchDialog = document.getElementById("search-dialog");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var themeToggle = document.getElementById("theme-toggle");
  var menuToggle = document.getElementById("menu-toggle");
  var currentArticleId = null;

  function readStorage(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Reading remains useful even when storage is unavailable.
    }
  }

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function articleIndexNumber(article) {
    var index = articles.findIndex(function (item) {
      return item.id === article.id;
    });
    return String(index + 1).padStart(2, "0");
  }

  function renderArticles(filter) {
    activeFilter = filter || "all";
    var visible = articles.filter(function (article) {
      return activeFilter === "all" || article.category === activeFilter;
    });

    articleGrid.innerHTML = visible.map(function (article) {
      var category = categories[article.category] || { label: article.category, color: "var(--forest)" };
      return [
        '<button class="article-card" type="button" data-open-article="', escapeHTML(article.id), '">',
          '<span class="article-card-top">',
            '<span class="article-category" style="--topic-color:', category.color, '">', escapeHTML(article.tag), '</span>',
            '<span class="article-number">NO. ', articleIndexNumber(article), '</span>',
          '</span>',
          '<h3>', escapeHTML(article.title), '</h3>',
          '<p>', escapeHTML(article.description), '</p>',
          '<span class="article-card-foot">',
            '<span>', category.label, ' · ', article.read, ' 分钟</span>',
            '<span aria-hidden="true">↗</span>',
          '</span>',
        '</button>'
      ].join("");
    }).join("");

    emptyState.hidden = visible.length !== 0;
    articleGrid.hidden = visible.length === 0;
    document.querySelectorAll("[data-filter]").forEach(function (control) {
      var isActive = control.getAttribute("data-filter") === activeFilter;
      control.classList.toggle("is-active", isActive && control.classList.contains("filter-chip"));
    });
    document.querySelectorAll(".topic-link").forEach(function (control) {
      control.classList.toggle("is-active", control.getAttribute("data-filter") === activeFilter);
    });
  }

  function setFilter(filter, shouldScroll) {
    if (currentArticleId) {
      history.pushState(null, "", "#library");
      showHome();
    }
    renderArticles(filter);
    if (shouldScroll) {
      requestAnimationFrame(function () {
        document.getElementById("library").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    closeMenu();
  }

  function showHome() {
    currentArticleId = null;
    articleView.hidden = true;
    homeView.hidden = false;
    document.title = "applicableai.notes · AI 实践知识库";
    document.querySelectorAll(".side-link").forEach(function (link) {
      link.classList.remove("is-active");
    });
    var homeLink = document.querySelector('.side-link[href="#home"]');
    if (homeLink) homeLink.classList.add("is-active");
  }

  function updatePathProgress() {
    var readArticles = new Set(readStorage("aan-read-articles", []));
    var pathIds = ["codex-tour", "codex-context", "codex-workflow", "api-first-call"];
    var completeCount = pathIds.filter(function (id) {
      return readArticles.has(id);
    }).length;

    document.querySelectorAll(".path-step").forEach(function (step) {
      var articleId = step.getAttribute("data-open-article");
      step.classList.toggle("is-complete", readArticles.has(articleId));
      step.setAttribute("aria-pressed", String(readArticles.has(articleId)));
    });

    var progressBar = document.getElementById("path-progress-bar");
    var progressCopy = document.getElementById("path-progress-copy");
    var progressTrack = document.querySelector(".progress-track");
    progressBar.style.width = (completeCount / pathIds.length * 100) + "%";
    progressCopy.textContent = completeCount + " / " + pathIds.length;
    progressTrack.setAttribute("aria-valuenow", String(completeCount));
  }

  function setArticleRead(articleId, isRead) {
    var readArticles = new Set(readStorage("aan-read-articles", []));
    if (isRead) {
      readArticles.add(articleId);
    } else {
      readArticles.delete(articleId);
    }
    writeStorage("aan-read-articles", Array.from(readArticles));
    updatePathProgress();
  }

  function updateReadButton(articleId) {
    var button = document.getElementById("article-complete");
    var readArticles = new Set(readStorage("aan-read-articles", []));
    var isRead = readArticles.has(articleId);
    button.classList.toggle("is-complete", isRead);
    button.setAttribute("aria-pressed", String(isRead));
    button.querySelector("span").textContent = isRead ? "已完成阅读" : "标记为已读";
  }

  function addHeadingIds(article) {
    var headings = articleBody.querySelectorAll("h2");
    headings.forEach(function (heading, index) {
      heading.id = article.id + "-section-" + (index + 1);
    });
    return headings;
  }

  function renderToc(headings) {
    var toc = document.getElementById("article-toc");
    toc.innerHTML = "";
    headings.forEach(function (heading) {
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      link.setAttribute("data-toc-link", heading.id);
      toc.appendChild(link);
    });
  }

  function renderSources(article) {
    var sourceBox = document.getElementById("article-sources");
    if (!article.sources || article.sources.length === 0) {
      sourceBox.innerHTML = "<span>本文来自实践复盘，不依赖外部教程。</span>";
      return;
    }

    sourceBox.innerHTML = "";
    article.sources.forEach(function (source) {
      var link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = source.label + " ↗";
      sourceBox.appendChild(link);
    });
  }

  function renderArticleNavigation(article) {
    var nav = document.getElementById("article-nav");
    var index = articles.findIndex(function (item) {
      return item.id === article.id;
    });
    nav.innerHTML = "";

    [articles[index - 1], articles[index + 1]].forEach(function (neighbor, neighborIndex) {
      if (!neighbor) return;
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("data-open-article", neighbor.id);
      button.innerHTML = '<span>' + (neighborIndex === 0 ? "上一篇" : "下一篇") + '</span><strong>' +
        escapeHTML(neighbor.title) + "</strong>";
      nav.appendChild(button);
    });
  }

  function openArticle(articleId, updateHash) {
    var article = articleById[articleId];
    if (!article) {
      showHome();
      return;
    }

    currentArticleId = articleId;
    var category = categories[article.category] || { label: article.category };
    homeView.hidden = true;
    articleView.hidden = false;
    document.getElementById("article-title").textContent = article.title;
    document.getElementById("article-description").textContent = article.description;
    document.getElementById("article-meta").innerHTML =
      '<span class="article-category" style="--topic-color:' +
      (category.color || "var(--forest)") + '">' + escapeHTML(category.label) +
      '</span><span>' + escapeHTML(article.tag) + '</span><span>' + article.read +
      " 分钟阅读</span><span>更新于 " + escapeHTML(article.date) + "</span>";

    articleBody.innerHTML = article.html;
    var headings = addHeadingIds(article);
    renderToc(headings);
    renderSources(article);
    renderArticleNavigation(article);
    updateReadButton(article.id);
    articleView.querySelector(".article-paper").scrollTop = 0;
    document.title = article.title + " · applicableai.notes";

    if (updateHash !== false) {
      var nextHash = "#article/" + article.id;
      if (window.location.hash !== nextHash) {
        history.pushState(null, "", nextHash);
      }
    }

    closeSearch();
    closeMenu();
    window.scrollTo({ top: 0, behavior: "auto" });
    updateReadingProgress();
  }

  function handleRoute() {
    var hash = window.location.hash;
    if (hash.indexOf("#article/") === 0) {
      var id = decodeURIComponent(hash.slice("#article/".length));
      openArticle(id, false);
    } else if (currentArticleId && document.getElementById(hash.slice(1))) {
      return;
    } else {
      showHome();
    }
  }

  function closeMenu() {
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function renderSearch(query) {
    var normalized = query.trim().toLowerCase();
    var candidates = articles;
    if (normalized) {
      candidates = articles.filter(function (article) {
        var haystack = [
          article.title,
          article.description,
          article.tag,
          categories[article.category] ? categories[article.category].label : "",
          (article.keywords || []).join(" ")
        ].join(" ").toLowerCase();
        return haystack.indexOf(normalized) !== -1;
      });
    }

    searchItems = candidates.slice(0, 9);
    selectedSearchIndex = 0;

    if (searchItems.length === 0) {
      searchResults.innerHTML = '<div class="search-empty">没有找到相关笔记。试试“Codex”、"API" 或“切换”。</div>';
      return;
    }

    searchResults.innerHTML = searchItems.map(function (article, index) {
      var category = categories[article.category] || { label: article.category };
      return [
        '<button class="search-result', index === 0 ? " is-selected" : "",
        '" type="button" data-search-open="', escapeHTML(article.id), '">',
          '<span class="search-result-index">', String(index + 1).padStart(2, "0"), '</span>',
          '<span class="search-result-copy"><strong>', escapeHTML(article.title),
          '</strong><span>', escapeHTML(article.description), '</span></span>',
          '<span class="search-result-topic">', escapeHTML(category.label), '</span>',
        '</button>'
      ].join("");
    }).join("");
  }

  function openSearch() {
    if (typeof searchDialog.showModal === "function") {
      searchDialog.showModal();
    } else {
      searchDialog.setAttribute("open", "");
    }
    searchInput.value = "";
    renderSearch("");
    requestAnimationFrame(function () {
      searchInput.focus();
    });
  }

  function closeSearch() {
    if (searchDialog.open) {
      searchDialog.close();
    } else {
      searchDialog.removeAttribute("open");
    }
  }

  function updateSearchSelection(nextIndex) {
    if (searchItems.length === 0) return;
    selectedSearchIndex = (nextIndex + searchItems.length) % searchItems.length;
    document.querySelectorAll(".search-result").forEach(function (result, index) {
      result.classList.toggle("is-selected", index === selectedSearchIndex);
    });
    var selected = document.querySelectorAll(".search-result")[selectedSearchIndex];
    if (selected) selected.scrollIntoView({ block: "nearest" });
  }

  function updateReadingProgress() {
    if (articleView.hidden) {
      document.getElementById("reading-line").style.width = "0";
      return;
    }
    var paper = articleView.querySelector(".article-paper");
    var top = paper.getBoundingClientRect().top + window.scrollY;
    var height = paper.offsetHeight - window.innerHeight * 0.5;
    var progress = Math.max(0, Math.min(1, (window.scrollY - top + 120) / Math.max(height, 1)));
    document.getElementById("reading-line").style.width = (progress * 100) + "%";

    var headings = Array.from(articleBody.querySelectorAll("h2"));
    var activeId = headings.length ? headings[0].id : "";
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top < 150) activeId = heading.id;
    });
    document.querySelectorAll("[data-toc-link]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-toc-link") === activeId);
    });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      var helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      var copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (fallbackError) {
        copied = false;
      }
      helper.remove();
      return copied;
    }
  }

  document.addEventListener("click", function (event) {
    var tocLink = event.target.closest("#article-toc a");
    if (tocLink && currentArticleId) {
      event.preventDefault();
      var targetSection = document.getElementById(tocLink.getAttribute("data-toc-link"));
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#article/" + currentArticleId);
      }
      return;
    }

    var openTrigger = event.target.closest("[data-open-article]");
    if (openTrigger) {
      event.preventDefault();
      if (openTrigger.classList.contains("path-step")) {
        openTrigger.blur();
      }
      openArticle(openTrigger.getAttribute("data-open-article"));
      return;
    }

    var filterTrigger = event.target.closest("[data-filter]");
    if (filterTrigger) {
      event.preventDefault();
      setFilter(filterTrigger.getAttribute("data-filter"), true);
      return;
    }

    var filterLink = event.target.closest("[data-filter-link]");
    if (filterLink) {
      setFilter(filterLink.getAttribute("data-filter-link"), false);
      return;
    }

    var searchOpenTrigger = event.target.closest("[data-search-open]");
    if (searchOpenTrigger) {
      openArticle(searchOpenTrigger.getAttribute("data-search-open"));
      return;
    }

    var searchTerm = event.target.closest("[data-search-term]");
    if (searchTerm) {
      searchInput.value = searchTerm.getAttribute("data-search-term");
      renderSearch(searchInput.value);
      searchInput.focus();
      return;
    }

    var copyButton = event.target.closest(".copy-button");
    if (copyButton) {
      var codeBlock = copyButton.closest(".code-block");
      var code = codeBlock ? codeBlock.querySelector("code") : null;
      if (code) {
        copyText(code.textContent).then(function (copied) {
          copyButton.textContent = copied ? "已复制" : "复制失败";
          showToast(copied ? "代码已复制" : "浏览器未允许复制");
          setTimeout(function () {
            copyButton.textContent = "复制";
          }, 1600);
        });
      }
      return;
    }
  });

  document.getElementById("search-trigger").addEventListener("click", openSearch);
  document.getElementById("search-close").addEventListener("click", closeSearch);
  searchDialog.addEventListener("click", function (event) {
    if (event.target === searchDialog) closeSearch();
  });
  searchInput.addEventListener("input", function () {
    renderSearch(searchInput.value);
  });
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      updateSearchSelection(selectedSearchIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      updateSearchSelection(selectedSearchIndex - 1);
    } else if (event.key === "Enter" && searchItems[selectedSearchIndex]) {
      event.preventDefault();
      openArticle(searchItems[selectedSearchIndex].id);
    }
  });

  document.addEventListener("keydown", function (event) {
    var tag = document.activeElement && document.activeElement.tagName;
    var isTyping = tag === "INPUT" || tag === "TEXTAREA";
    if ((event.key === "k" || event.key === "K") && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      openSearch();
    } else if (event.key === "/" && !isTyping && !searchDialog.open) {
      event.preventDefault();
      openSearch();
    } else if (event.key === "Escape" && searchDialog.open) {
      closeSearch();
    }
  });

  themeToggle.addEventListener("click", function () {
    var nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("aan-theme", nextTheme);
    } catch (error) {
      // Theme still applies for this session.
    }
  });

  menuToggle.addEventListener("click", function () {
    var isOpen = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.getElementById("article-back").addEventListener("click", function () {
    history.replaceState(null, "", "#library");
    showHome();
    requestAnimationFrame(function () {
      document.getElementById("library").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("article-complete").addEventListener("click", function () {
    if (!currentArticleId) return;
    var readArticles = new Set(readStorage("aan-read-articles", []));
    var nextRead = !readArticles.has(currentArticleId);
    setArticleRead(currentArticleId, nextRead);
    updateReadButton(currentArticleId);
    showToast(nextRead ? "已加入学习进度" : "已从学习进度移除");
  });

  document.getElementById("article-share").addEventListener("click", async function () {
    if (!currentArticleId) return;
    var copied = await copyText(window.location.href);
    showToast(copied ? "文章链接已复制" : "复制链接失败");
  });

  window.addEventListener("hashchange", function () {
    handleRoute();
  });
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);

  var searchShortcut = document.querySelector(".search-trigger kbd");
  if (searchShortcut && !/Mac|iPhone|iPad/.test(navigator.platform)) {
    searchShortcut.textContent = "Ctrl K";
  }

  renderArticles("all");
  updatePathProgress();
  handleRoute();
}());

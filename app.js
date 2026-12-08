/**
 * ============================================================================
 * PORTFOLIO RENDERER & INTERACTIVITY
 * ============================================================================
 * Dynamically builds the entire DOM from `window.PORTFOLIO_DATA` (data.js).
 * Automatically omits empty/missing optional fields and disabled sections.
 * ============================================================================
 */

(function () {
  "use strict";

  var THEME_STORAGE_KEY = "bp-portfolio-theme";
  var toastTimer = null;

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */

  function hasValue(val) {
    if (typeof val === "string") {
      return val.trim().length > 0;
    }
    return val !== undefined && val !== null && val !== false;
  }

  function cleanString(val) {
    return typeof val === "string" ? val.trim() : "";
  }

  function cleanList(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.map(cleanString).filter(Boolean);
  }

  function isTodoPlaceholder(val) {
    return /^todo:/i.test(cleanString(val));
  }

  function stripTodoPrefix(val) {
    return cleanString(val).replace(/^todo:\s*/i, "");
  }

  function isSafeUrl(url) {
    var trimmed = cleanString(url);
    if (!trimmed) return false;
    return /^(https?:\/\/|mailto:|\/|\.\/|\.\.\/|#)/i.test(trimmed);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createSvgIcon(name) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    function addPath(d) {
      var p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    }

    if (name === "copy") {
      var rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "5.5");
      rect.setAttribute("y", "5.5");
      rect.setAttribute("width", "8");
      rect.setAttribute("height", "8");
      rect.setAttribute("rx", "1.5");
      svg.appendChild(rect);
      addPath("M10.5 5.5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9A1.5 1.5 0 0 0 3.5 10.5H5.5");
    } else if (name === "arrowUpRight") {
      addPath("M4.5 11.5L11.5 4.5");
      addPath("M5.5 4.5H11.5V10.5");
    } else if (name === "arrowUp") {
      addPath("M8 12.5V3.5");
      addPath("M4 7.5L8 3.5L12 7.5");
    } else if (name === "sun") {
      var circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", "8");
      circle.setAttribute("cy", "8");
      circle.setAttribute("r", "3");
      svg.appendChild(circle);
      addPath("M8 1.5V2.75M8 13.25V14.5M1.5 8H2.75M13.25 8H14.5M3.4 3.4L4.3 4.3M11.7 11.7L12.6 12.6M12.6 3.4L11.7 4.3M4.3 11.7L3.4 12.6");
    } else if (name === "moon") {
      addPath("M13.2 9.9A5.5 5.5 0 0 1 6.1 2.8a5.5 5.5 0 1 0 7.1 7.1Z");
    }

    return svg;
  }

  /* --------------------------------------------------------------------------
     Toast & Clipboard
     -------------------------------------------------------------------------- */

  function showToast(message) {
    var toastEl = document.getElementById("toast");
    if (!toastEl || !hasValue(message)) return;

    toastEl.textContent = message;
    toastEl.classList.add("is-visible");

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        var copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (copied) {
          resolve();
        } else {
          reject(new Error("Copy command failed"));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  /* --------------------------------------------------------------------------
     SEO Sync
     -------------------------------------------------------------------------- */

  function setMetaTag(attrName, attrVal, content) {
    if (!hasValue(content)) return;
    var selector = 'meta[' + attrName + '="' + attrVal + '"]';
    var meta = document.head.querySelector(selector);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attrName, attrVal);
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", content);
  }

  function syncSeo(seo) {
    if (!seo || typeof seo !== "object") return;

    if (hasValue(seo.title)) {
      document.title = cleanString(seo.title);
      setMetaTag("property", "og:title", cleanString(seo.title));
      setMetaTag("name", "twitter:title", cleanString(seo.title));
    }

    if (hasValue(seo.description)) {
      setMetaTag("name", "description", cleanString(seo.description));
      setMetaTag("property", "og:description", cleanString(seo.description));
      setMetaTag("name", "twitter:description", cleanString(seo.description));
    }

    if (hasValue(seo.author)) {
      setMetaTag("name", "author", cleanString(seo.author));
    }

    if (hasValue(seo.siteName)) {
      setMetaTag("property", "og:site_name", cleanString(seo.siteName));
    }

    if (hasValue(seo.url) && isSafeUrl(seo.url)) {
      var cleanUrl = cleanString(seo.url);
      setMetaTag("property", "og:url", cleanUrl);
      var canonical = document.head.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", cleanUrl);
    }

    if (hasValue(seo.ogImage) && isSafeUrl(seo.ogImage)) {
      var cleanImg = cleanString(seo.ogImage);
      setMetaTag("property", "og:image", cleanImg);
      setMetaTag("name", "twitter:image", cleanImg);
    }
  }

  /* --------------------------------------------------------------------------
     Theme Management
     -------------------------------------------------------------------------- */

  function getCurrentTheme() {
    var current = document.documentElement.getAttribute("data-theme");
    return current === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);

    var themeMeta = document.head.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", next === "dark" ? "#111113" : "#FAFAFA");
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage restrictions
      }
    }
  }

  function updateThemeButton(btn, labels) {
    if (!btn) return;
    var current = getCurrentTheme();
    var showTargetDark = current === "light";
    var nextLabel = showTargetDark
      ? cleanString(labels.themeDarkLabel) || "Dark"
      : cleanString(labels.themeLightLabel) || "Light";
    var ariaBase = cleanString(labels.themeToggleAria) || "Toggle color theme";

    btn.textContent = "";
    btn.appendChild(createSvgIcon(showTargetDark ? "moon" : "sun"));
    btn.appendChild(document.createTextNode(nextLabel));
    btn.setAttribute(
      "aria-label",
      ariaBase + " (switch to " + (showTargetDark ? "dark" : "light") + ")"
    );
    btn.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
  }

  function initSystemThemeListener(btn, labels) {
    if (!window.matchMedia) return;
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var handler = function (event) {
      try {
        var saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return;
      } catch (e) {
        // Proceed with OS change
      }
      applyTheme(event.matches ? "dark" : "light", false);
      updateThemeButton(btn, labels);
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handler);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(handler);
    }
  }

  /* --------------------------------------------------------------------------
     Shared Component Builders
     -------------------------------------------------------------------------- */

  function createSmartLink(opts) {
    var rawUrl = cleanString(opts.href);
    if (!rawUrl) return null;

    var isTodo = isTodoPlaceholder(rawUrl);
    if (!isTodo && !isSafeUrl(rawUrl)) return null;

    var link = el("a", opts.className || "inline-link");
    if (isTodo) {
      link.setAttribute("href", "#todo-placeholder");
      link.setAttribute("data-placeholder", "true");
      link.setAttribute("title", "Placeholder — update TODO value in data.js");
      link.addEventListener("click", function (event) {
        event.preventDefault();
        showToast(opts.todoToast || "Placeholder link — update TODO in data.js");
      });
    } else {
      link.setAttribute("href", rawUrl);
      if (opts.external) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      }
    }

    if (opts.leadingIcon) {
      link.appendChild(createSvgIcon(opts.leadingIcon));
    }
    link.appendChild(document.createTextNode(opts.label));
    if (opts.trailingIcon) {
      link.appendChild(createSvgIcon(opts.trailingIcon));
    }

    return link;
  }

  function createTags(items) {
    var list = cleanList(items);
    if (!list.length) return null;

    var ul = el("ul", "tag-list");
    list.forEach(function (item) {
      ul.appendChild(el("li", "tag", item));
    });
    return ul;
  }

  function createSectionShell(id, headingData) {
    var section = el("section", "portfolio-section");
    section.id = id;
    section.setAttribute("aria-labelledby", id + "-heading");

    var header = el("header", "section-header");
    var row = el("div", "section-heading-row");

    if (headingData && hasValue(headingData.kicker)) {
      row.appendChild(el("span", "section-kicker", cleanString(headingData.kicker)));
    }

    var titleText =
      headingData && hasValue(headingData.title)
        ? cleanString(headingData.title)
        : id;
    var h2 = el("h2", "section-title", titleText);
    h2.id = id + "-heading";
    row.appendChild(h2);
    header.appendChild(row);

    if (headingData && hasValue(headingData.subtitle)) {
      header.appendChild(
        el("p", "section-subtitle", cleanString(headingData.subtitle))
      );
    }

    section.appendChild(header);
    return section;
  }

  /* --------------------------------------------------------------------------
     Section Renderers
     -------------------------------------------------------------------------- */

  function renderHeader(data, visibleSections) {
    var headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    headerEl.textContent = "";
    var ui = data.ui || {};
    var labels = ui.labels || {};

    if (hasValue(ui.headerLabel)) {
      var brand = el("a", "header-brand", cleanString(ui.headerLabel));
      brand.setAttribute("href", "#top");
      headerEl.appendChild(brand);
    }

    var controls = el("div", "header-controls");

    if (ui.showHeaderNav !== false && visibleSections.length > 0) {
      var nav = el("nav", "header-nav");
      nav.setAttribute("aria-label", "Sections");
      visibleSections.forEach(function (sec) {
        var navLink = el("a", "header-nav-link", sec.navLabel);
        navLink.setAttribute("href", "#" + sec.id);
        nav.appendChild(navLink);
      });
      controls.appendChild(nav);
    }

    var toggleBtn = el("button", "theme-toggle");
    toggleBtn.type = "button";
    updateThemeButton(toggleBtn, labels);
    toggleBtn.addEventListener("click", function () {
      var next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      updateThemeButton(toggleBtn, labels);
    });
    initSystemThemeListener(toggleBtn, labels);

    controls.appendChild(toggleBtn);
    headerEl.appendChild(controls);
  }

  function renderHero(data) {
    var profile = data.profile;
    if (!profile || typeof profile !== "object") return null;

    var labels = (data.ui && data.ui.labels) || {};
    var section = el("section", "hero");
    section.setAttribute("aria-label", "Profile");

    if (hasValue(profile.name)) {
      section.appendChild(el("h1", "hero-name", cleanString(profile.name)));
    }
    if (hasValue(profile.headline)) {
      section.appendChild(
        el("p", "hero-headline", cleanString(profile.headline))
      );
    }
    if (hasValue(profile.subheadline)) {
      section.appendChild(
        el("p", "hero-subheadline", cleanString(profile.subheadline))
      );
    }
    if (hasValue(profile.summary)) {
      section.appendChild(el("p", "hero-summary", cleanString(profile.summary)));
    }

    if (hasValue(profile.status)) {
      var statusBox = el("div", "hero-status");
      if (profile.showStatusDot !== false) {
        var dot = el("span", "status-dot");
        dot.setAttribute("aria-hidden", "true");
        statusBox.appendChild(dot);
      }
      statusBox.appendChild(el("p", "", cleanString(profile.status)));
      section.appendChild(statusBox);
    }

    var linksData = profile.links || {};
    var linkNodes = [];

    if (hasValue(linksData.email)) {
      var rawEmail = cleanString(linksData.email);
      var emailIsTodo = isTodoPlaceholder(rawEmail);
      var emailAddress = emailIsTodo ? stripTodoPrefix(rawEmail) : rawEmail;

      var emailBtn = el("button", "action-link");
      emailBtn.type = "button";
      emailBtn.setAttribute(
        "title",
        emailIsTodo
          ? "Placeholder email — update TODO in data.js"
          : "Copy " + emailAddress
      );
      emailBtn.appendChild(createSvgIcon("copy"));
      emailBtn.appendChild(
        document.createTextNode(cleanString(labels.emailButton) || "Email")
      );
      emailBtn.addEventListener("click", function () {
        copyToClipboard(emailAddress)
          .then(function () {
            showToast(
              emailIsTodo
                ? cleanString(labels.emailTodoToast) ||
                    "Placeholder email copied — update TODO in data.js"
                : cleanString(labels.emailCopiedToast) ||
                    "Email copied to clipboard"
            );
          })
          .catch(function () {
            showToast(emailAddress);
          });
      });
      linkNodes.push(emailBtn);
    }

    var githubNode = createSmartLink({
      href: linksData.github,
      label: cleanString(labels.githubLink) || "GitHub",
      className: "action-link",
      trailingIcon: "arrowUpRight",
      external: true,
      todoToast: labels.todoLinkToast,
    });
    if (githubNode) linkNodes.push(githubNode);

    var linkedinNode = createSmartLink({
      href: linksData.linkedin,
      label: cleanString(labels.linkedinLink) || "LinkedIn",
      className: "action-link",
      trailingIcon: "arrowUpRight",
      external: true,
      todoToast: labels.todoLinkToast,
    });
    if (linkedinNode) linkNodes.push(linkedinNode);

    var resumeNode = createSmartLink({
      href: linksData.resumeUrl,
      label: cleanString(labels.resumeLink) || "Resume",
      className: "action-link",
      trailingIcon: "arrowUpRight",
      external: true,
      todoToast: labels.todoLinkToast,
    });
    if (resumeNode) linkNodes.push(resumeNode);

    if (linkNodes.length > 0) {
      var linksRow = el("div", "hero-links");
      linkNodes.forEach(function (node) {
        linksRow.appendChild(node);
      });
      section.appendChild(linksRow);
    }

    return section.childNodes.length > 0 ? section : null;
  }

  function createCardItem(opts) {
    var li = el("li", "card");

    var top = el("div", "card-top");
    var titleGroup = el("div", "card-title-group");

    if (hasValue(opts.title)) {
      titleGroup.appendChild(el("h3", "card-title", cleanString(opts.title)));
    }
    if (hasValue(opts.subtitle)) {
      titleGroup.appendChild(
        el("span", "card-subtitle", cleanString(opts.subtitle))
      );
    }
    if (titleGroup.childNodes.length > 0) {
      top.appendChild(titleGroup);
    }

    if (hasValue(opts.metric)) {
      top.appendChild(el("span", "metric-badge", cleanString(opts.metric)));
    }

    if (top.childNodes.length > 0) {
      li.appendChild(top);
    }

    if (hasValue(opts.description)) {
      li.appendChild(
        el("p", "card-description", cleanString(opts.description))
      );
    }

    var tagsEl = createTags(opts.tags);
    if (tagsEl) li.appendChild(tagsEl);

    var renderedLinks = (opts.links || [])
      .map(function (linkCfg) {
        return createSmartLink({
          href: linkCfg.href,
          label: linkCfg.label,
          trailingIcon: "arrowUpRight",
          external: true,
          todoToast: opts.todoToast,
        });
      })
      .filter(Boolean);

    if (renderedLinks.length > 0) {
      var linksBar = el("div", "card-links");
      renderedLinks.forEach(function (node) {
        linksBar.appendChild(node);
      });
      li.appendChild(linksBar);
    }

    return li;
  }

  function renderImpactSection(data) {
    var items = Array.isArray(data.impact)
      ? data.impact.filter(function (item) {
          return item && (hasValue(item.title) || hasValue(item.description));
        })
      : [];
    if (!items.length) return null;

    var ui = data.ui || {};
    var labels = ui.labels || {};
    var heading = (ui.headings && ui.headings.impact) || {
      title: "Selected Impact",
    };
    var section = createSectionShell("impact", heading);
    var list = el("ul", "card-list");

    items.forEach(function (item) {
      list.appendChild(
        createCardItem({
          title: item.title,
          subtitle: item.subtitle,
          metric: item.metric,
          description: item.description,
          tags: item.tags,
          todoToast: labels.todoLinkToast,
          links: [
            {
              href: item.url,
              label: cleanString(labels.impactUrlLink) || "Details",
            },
          ],
        })
      );
    });

    section.appendChild(list);
    return section;
  }

  function renderExperienceSection(data) {
    var items = Array.isArray(data.experience)
      ? data.experience.filter(function (item) {
          return (
            item &&
            (hasValue(item.role) ||
              hasValue(item.summary) ||
              cleanList(item.highlights).length > 0)
          );
        })
      : [];
    if (!items.length) return null;

    var ui = data.ui || {};
    var labels = ui.labels || {};
    var heading = (ui.headings && ui.headings.experience) || {
      title: "Experience",
    };
    var section = createSectionShell("experience", heading);
    var list = el("ul", "experience-list");

    items.forEach(function (item) {
      var li = el("li", "experience-item");
      var header = el("div", "experience-header");

      var roleRow = el("div", "experience-role-row");
      if (hasValue(item.role)) {
        roleRow.appendChild(el("h3", "experience-role", cleanString(item.role)));
      }

      var hasMeta = hasValue(item.period) || hasValue(item.location);
      if (hasMeta) {
        var meta = el("div", "experience-meta");
        if (hasValue(item.period)) {
          meta.appendChild(el("span", "", cleanString(item.period)));
        }
        if (hasValue(item.location)) {
          meta.appendChild(el("span", "", cleanString(item.location)));
        }
        roleRow.appendChild(meta);
      }

      if (roleRow.childNodes.length > 0) {
        header.appendChild(roleRow);
      }

      if (hasValue(item.subtitle)) {
        header.appendChild(
          el("p", "experience-subtitle", cleanString(item.subtitle))
        );
      }

      if (header.childNodes.length > 0) {
        li.appendChild(header);
      }

      if (hasValue(item.summary)) {
        li.appendChild(
          el("p", "experience-summary", cleanString(item.summary))
        );
      }

      var bullets = cleanList(item.highlights);
      if (bullets.length > 0) {
        var ul = el("ul", "experience-highlights");
        bullets.forEach(function (bullet) {
          ul.appendChild(el("li", "", bullet));
        });
        li.appendChild(ul);
      }

      var tagsEl = createTags(item.tags);
      if (tagsEl) li.appendChild(tagsEl);

      var urlLink = createSmartLink({
        href: item.url,
        label: cleanString(labels.experienceUrlLink) || "Reference",
        trailingIcon: "arrowUpRight",
        external: true,
        todoToast: labels.todoLinkToast,
      });
      if (urlLink) {
        var linksBar = el("div", "card-links");
        linksBar.appendChild(urlLink);
        li.appendChild(linksBar);
      }

      list.appendChild(li);
    });

    section.appendChild(list);
    return section;
  }

  function renderProjectsSection(data) {
    var items = Array.isArray(data.projects)
      ? data.projects.filter(function (item) {
          return item && (hasValue(item.name) || hasValue(item.description));
        })
      : [];
    if (!items.length) return null;

    var ui = data.ui || {};
    var labels = ui.labels || {};
    var heading = (ui.headings && ui.headings.projects) || {
      title: "Projects & Open Source",
    };
    var section = createSectionShell("projects", heading);
    var list = el("ul", "card-list");

    items.forEach(function (item) {
      list.appendChild(
        createCardItem({
          title: item.name,
          subtitle: item.subtitle,
          metric: item.metric,
          description: item.description,
          tags: item.tags,
          todoToast: labels.todoLinkToast,
          links: [
            {
              href: item.url,
              label: cleanString(labels.projectUrlLink) || "Live / Package",
            },
            {
              href: item.repo,
              label: cleanString(labels.projectRepoLink) || "GitHub",
            },
          ],
        })
      );
    });

    section.appendChild(list);
    return section;
  }

  function renderStackSection(data) {
    var groups = Array.isArray(data.stack)
      ? data.stack.filter(function (group) {
          return (
            group &&
            hasValue(group.category) &&
            cleanList(group.items).length > 0
          );
        })
      : [];
    if (!groups.length) return null;

    var ui = data.ui || {};
    var heading = (ui.headings && ui.headings.stack) || {
      title: "Technical Stack",
    };
    var section = createSectionShell("stack", heading);
    var list = el("div", "stack-list");

    groups.forEach(function (group) {
      var row = el("div", "stack-row");
      row.appendChild(el("h3", "stack-category", cleanString(group.category)));

      var itemsList = el("ul", "stack-items");
      cleanList(group.items).forEach(function (item) {
        itemsList.appendChild(el("li", "stack-item", item));
      });
      row.appendChild(itemsList);
      list.appendChild(row);
    });

    section.appendChild(list);
    return section;
  }

  function renderFooter(data) {
    var footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.textContent = "";
    var sections = data.sections || {};
    var footer = data.footer || {};
    var labels = (data.ui && data.ui.labels) || {};

    var hasText = hasValue(footer.text);
    var hasNote = hasValue(footer.note);
    var showTop = footer.showBackToTop === true;

    if (sections.footer === false || (!hasText && !hasNote && !showTop)) {
      footerEl.hidden = true;
      return;
    }

    footerEl.hidden = false;

    if (hasText || hasNote) {
      var meta = el("div", "footer-meta");
      if (hasText) meta.appendChild(el("p", "footer-text", cleanString(footer.text)));
      if (hasNote) meta.appendChild(el("p", "footer-note", cleanString(footer.note)));
      footerEl.appendChild(meta);
    }

    if (showTop) {
      var topLink = el("a", "back-to-top");
      topLink.setAttribute("href", "#top");
      topLink.appendChild(
        document.createTextNode(cleanString(labels.backToTop) || "Back to top")
      );
      topLink.appendChild(createSvgIcon("arrowUp"));
      footerEl.appendChild(topLink);
    }
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */

  function init() {
    var mainEl = document.getElementById("main-content");
    if (!mainEl) return;

    var data = window.PORTFOLIO_DATA;
    if (!data || typeof data !== "object") {
      mainEl.appendChild(
        el(
          "div",
          "config-error",
          "Unable to load portfolio data. Check data.js for syntax errors."
        )
      );
      return;
    }

    syncSeo(data.seo);
    applyTheme(getCurrentTheme(), false);

    var sectionsConfig = data.sections || {};
    var headings = (data.ui && data.ui.headings) || {};
    var renderedSections = [];
    var navSections = [];

    var heroEl = renderHero(data);
    if (heroEl) mainEl.appendChild(heroEl);

    var sectionSpecs = [
      {
        key: "impact",
        id: "impact",
        navFallback: "Impact",
        render: renderImpactSection,
      },
      {
        key: "experience",
        id: "experience",
        navFallback: "Experience",
        render: renderExperienceSection,
      },
      {
        key: "projects",
        id: "projects",
        navFallback: "Projects",
        render: renderProjectsSection,
      },
      {
        key: "stack",
        id: "stack",
        navFallback: "Stack",
        render: renderStackSection,
      },
    ];

    sectionSpecs.forEach(function (spec) {
      if (sectionsConfig[spec.key] === false) return;
      var node = spec.render(data);
      if (!node) return;

      renderedSections.push(node);
      var headingCfg = headings[spec.key] || {};
      var navText = hasValue(headingCfg.navLabel)
        ? cleanString(headingCfg.navLabel)
        : hasValue(headingCfg.title)
        ? cleanString(headingCfg.title)
        : spec.navFallback;
      navSections.push({
        id: spec.id,
        navLabel: navText,
      });
    });

    renderedSections.forEach(function (node) {
      mainEl.appendChild(node);
    });

    renderHeader(data, navSections);
    renderFooter(data);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

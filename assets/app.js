(function () {
  "use strict";

  /* ---------------------------------------------------------------- year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------------------------------------------- mobile menu */
  var menuButton = document.getElementById("menuButton");
  var mobileMenu = document.getElementById("mobileMenu");
  var menuOpenIcon = document.getElementById("menuOpenIcon");
  var menuCloseIcon = document.getElementById("menuCloseIcon");

  if (menuButton && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.hidden = !open;
      if (menuOpenIcon) menuOpenIcon.hidden = open;
      if (menuCloseIcon) menuCloseIcon.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };

    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024 && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* ---------------------------------------------------- homepage search */
  var homeSearch = document.getElementById("directorySearch");
  if (homeSearch) {
    homeSearch.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.getElementById("directorySearchInput");
      var type = homeSearch.querySelector('input[name="directoryType"]:checked');
      var query = input ? input.value.trim() : "";
      var target = type && type.value === "companies" ? "companies.html" : "professionals.html";
      window.location.href = query ? target + "?q=" + encodeURIComponent(query) : target;
    });
  }

  /* ------------------------------------------------ directory filtering */
  function initDirectory(root) {
    var grid = root.querySelector("[data-dir-grid]");
    if (!grid) return;

    var search = root.querySelector("[data-dir-search]");
    var searchForm = root.querySelector("[data-dir-search-form]");
    var sortSelect = root.querySelector("[data-dir-sort]");
    var countEl = root.querySelector("[data-dir-count]");
    var chipsEl = root.querySelector("[data-dir-chips]");
    var emptyEl = root.querySelector("[data-dir-empty]");
    var paginationEl = root.querySelector("[data-dir-pagination]");
    var noun = root.getAttribute("data-noun") || "results";
    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-card]"));

    function readSelects() {
      var filters = {};
      root.querySelectorAll("select[data-filter]").forEach(function (select) {
        filters[select.getAttribute("data-filter")] = select.value;
      });
      return filters;
    }

    function readCheckboxes() {
      var filters = {};
      root.querySelectorAll('input[type="checkbox"][data-filter]').forEach(function (box) {
        if (!box.checked) return;
        var name = box.getAttribute("data-filter");
        (filters[name] = filters[name] || []).push(box.value);
      });
      return filters;
    }

    function cardValues(card, key) {
      return (card.getAttribute("data-" + key) || "").split("|").filter(Boolean);
    }

    function matches(card) {
      var query = search ? search.value.trim().toLowerCase() : "";
      if (query) {
        var haystack = [
          card.getAttribute("data-name"),
          card.getAttribute("data-headline"),
          card.getAttribute("data-summary")
        ].join(" ").toLowerCase();
        if (haystack.indexOf(query) === -1) return false;
      }

      var selects = readSelects();
      for (var key in selects) {
        if (!selects[key]) continue;
        if (cardValues(card, key).indexOf(selects[key]) === -1) return false;
      }

      var checks = readCheckboxes();
      for (var name in checks) {
        var values = cardValues(card, name);
        var ok = checks[name].some(function (value) { return values.indexOf(value) !== -1; });
        if (!ok) return false;
      }

      return true;
    }

    function clearControls() {
      if (search) search.value = "";
      root.querySelectorAll("select[data-filter]").forEach(function (select) { select.value = ""; });
      root.querySelectorAll('input[type="checkbox"][data-filter]').forEach(function (box) { box.checked = false; });
      if (sortSelect) sortSelect.value = "name";
    }

    function renderChips() {
      if (!chipsEl) return;

      var active = [];
      root.querySelectorAll("select[data-filter]").forEach(function (select) {
        if (!select.value) return;
        active.push({
          label: select.options[select.selectedIndex].text,
          clear: function () { select.value = ""; }
        });
      });

      root.querySelectorAll('input[type="checkbox"][data-filter]').forEach(function (box) {
        if (!box.checked) return;
        active.push({
          label: box.value,
          clear: function () { box.checked = false; }
        });
      });

      chipsEl.innerHTML = "";
      chipsEl.hidden = active.length === 0;

      active.forEach(function (chip) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-[12px] font-semibold text-slate-700 transition hover:border-slate-400 hover:text-navy-900";
        button.setAttribute("aria-label", "Remove filter: " + chip.label);
        button.appendChild(document.createTextNode(chip.label));

        var close = document.createElement("span");
        close.setAttribute("aria-hidden", "true");
        close.textContent = "×";
        button.appendChild(close);

        button.addEventListener("click", function () {
          chip.clear();
          render();
        });

        chipsEl.appendChild(button);
      });
    }

    function render() {
      var visible = 0;

      cards.forEach(function (card) {
        var show = matches(card);
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (sortSelect) {
        var mode = sortSelect.value;
        cards.slice().sort(function (a, b) {
          if (mode === "updated") {
            return (b.getAttribute("data-updated") || "").localeCompare(a.getAttribute("data-updated") || "");
          }
          return (a.getAttribute("data-name") || "").localeCompare(b.getAttribute("data-name") || "");
        }).forEach(function (card) { grid.appendChild(card); });
      }

      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + cards.length + " " + noun;
      }

      grid.hidden = visible === 0;
      if (emptyEl) emptyEl.hidden = visible !== 0;
      if (paginationEl) paginationEl.hidden = visible === 0;

      renderChips();
    }

    root.querySelectorAll("[data-filter]").forEach(function (control) {
      control.addEventListener("change", render);
    });

    if (search) search.addEventListener("input", render);
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        render();
      });
    }
    if (sortSelect) sortSelect.addEventListener("change", render);

    root.querySelectorAll("[data-dir-reset]").forEach(function (button) {
      button.addEventListener("click", function () {
        clearControls();
        render();
      });
    });

    var params = new URLSearchParams(window.location.search);

    var query = params.get("q");
    if (query && search) search.value = query;

    var spec = params.get("spec");
    if (spec) {
      root.querySelectorAll('input[data-filter="spec"]').forEach(function (box) {
        if (box.value === spec) box.checked = true;
      });
    }

    var location = params.get("location");
    if (location) {
      var locationSelect = root.querySelector('select[data-filter="location"]');
      if (locationSelect) locationSelect.value = location;
    }

    render();
  }

  document.querySelectorAll("[data-directory]").forEach(initDirectory);

  /* -------------------------------------------------- listing submission */
  var listingForm = document.getElementById("listingForm");
  if (listingForm) {
    var typeGroups = {
      individual: document.getElementById("individualFields"),
      company: document.getElementById("companyFields")
    };
    var confirmation = document.getElementById("listingConfirmation");

    function syncListingType() {
      var checked = document.querySelector('input[name="listingType"]:checked');
      var type = checked ? checked.value : "individual";

      Object.keys(typeGroups).forEach(function (key) {
        var group = typeGroups[key];
        if (!group) return;
        var active = key === type;
        group.hidden = !active;
        group.querySelectorAll("input, select, textarea").forEach(function (field) {
          field.disabled = !active;
        });
      });
    }

    document.querySelectorAll('input[name="listingType"]').forEach(function (radio) {
      radio.addEventListener("change", syncListingType);
    });
    syncListingType();

    listingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      function validateGroup(name, message) {
        var boxes = Array.prototype.slice.call(
          document.querySelectorAll('input[name="' + name + '"]')
        ).filter(function (box) { return !box.disabled; });
        if (!boxes.length) return true;
        var anyChecked = boxes.some(function (box) { return box.checked; });
        boxes[0].setCustomValidity(anyChecked ? "" : message);
        return anyChecked;
      }

      var individualOk = validateGroup("individualSpec", "Select at least one specialization.");
      var companyOk = validateGroup("companyService", "Select at least one SEO service.");

      if (!individualOk || !companyOk) {
        listingForm.reportValidity();
        var invalid = listingForm.querySelector("input:invalid");
        if (invalid) invalid.focus({ preventScroll: true });
        return;
      }

      listingForm.hidden = true;
      if (!confirmation) return;
      confirmation.hidden = false;
      var heading = confirmation.querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    ["individualSpec", "companyService"].forEach(function (name) {
      var boxes = document.querySelectorAll('input[name="' + name + '"]');
      boxes.forEach(function (box) {
        box.addEventListener("change", function () {
          boxes.forEach(function (other) { other.setCustomValidity(""); });
        });
      });
    });

    document.querySelectorAll("[data-back-to-listing]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (confirmation) confirmation.hidden = true;
        listingForm.hidden = false;
        listingForm.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ----------------------------------------------------------- claim flow */
  var claimList = document.getElementById("claimResults");
  if (claimList) {
    var claimSearch = document.getElementById("claimSearch");
    var claimPanel = document.getElementById("claimPanel");
    var claimForm = document.getElementById("claimForm");
    var claimConfirmation = document.getElementById("claimConfirmation");
    var claimEmpty = document.getElementById("claimEmpty");
    var claimSelectedName = document.getElementById("claimSelectedName");
    var claimSelectedMeta = document.getElementById("claimSelectedMeta");
    var claimItems = Array.prototype.slice.call(claimList.querySelectorAll("[data-claim-item]"));

    function filterClaimItems() {
      var query = claimSearch ? claimSearch.value.trim().toLowerCase() : "";
      var visible = 0;

      claimItems.forEach(function (item) {
        var show = !query || item.textContent.toLowerCase().indexOf(query) !== -1;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (claimEmpty) claimEmpty.hidden = visible !== 0;
    }

    if (claimSearch) claimSearch.addEventListener("input", filterClaimItems);

    claimItems.forEach(function (item) {
      var button = item.querySelector("[data-claim-select]");
      if (!button) return;
      button.addEventListener("click", function () {
        if (claimSelectedName) claimSelectedName.textContent = item.getAttribute("data-claim-name") || "";
        if (claimSelectedMeta) claimSelectedMeta.textContent = item.getAttribute("data-claim-meta") || "";
        if (claimPanel) {
          claimPanel.hidden = false;
          claimPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (claimForm) claimForm.hidden = false;
        if (claimConfirmation) claimConfirmation.hidden = true;
        var firstField = claimForm ? claimForm.querySelector("input, select, textarea") : null;
        if (firstField) firstField.focus({ preventScroll: true });
      });
    });

    if (claimForm) {
      claimForm.addEventListener("submit", function (event) {
        event.preventDefault();
        claimForm.hidden = true;
        if (!claimConfirmation) return;
        claimConfirmation.hidden = false;
        var heading = claimConfirmation.querySelector("h2");
        if (heading) heading.setAttribute("tabindex", "-1");
        if (heading) heading.focus({ preventScroll: true });
        claimConfirmation.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    document.querySelectorAll("[data-claim-reset]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (claimPanel) claimPanel.hidden = true;
        if (claimConfirmation) claimConfirmation.hidden = true;
        if (claimSearch) {
          claimSearch.scrollIntoView({ behavior: "smooth", block: "center" });
          claimSearch.focus({ preventScroll: true });
        }
      });
    });
  }

  /* ------------------------------------------------------ resource filter */
  var resourceButtons = document.querySelectorAll("[data-resource-filter]");
  if (resourceButtons.length) {
    var resourceCards = Array.prototype.slice.call(document.querySelectorAll("[data-resource-card]"));

    resourceButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-resource-filter");

        resourceButtons.forEach(function (other) {
          var active = other === button;
          other.setAttribute("aria-pressed", String(active));
          other.classList.toggle("bg-navy-900", active);
          other.classList.toggle("border-navy-900", active);
          other.classList.toggle("border-slate-300", !active);
          other.classList.toggle("text-white", active);
          other.classList.toggle("bg-white", !active);
          other.classList.toggle("text-slate-700", !active);
        });

        resourceCards.forEach(function (card) {
          card.hidden = value !== "all" && card.getAttribute("data-category") !== value;
        });
      });
    });
  }

  /* ----------------------------------------------------------- vote flow */
  var voteForm = document.getElementById("voteForm");
  if (voteForm) {
    var voteConfirmation = document.getElementById("voteConfirmation");
    var voteNomineeName = document.getElementById("voteNomineeName");
    var voteNomineeField = document.getElementById("voteNomineeField");

    voteForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var selected = voteForm.querySelector('input[name="nominee"]:checked');
      if (!selected) {
        voteForm.reportValidity();
        return;
      }

      if (voteNomineeName) voteNomineeName.textContent = selected.getAttribute("data-nominee-name") || "";
      if (voteNomineeField) voteNomineeField.textContent = selected.getAttribute("data-nominee-field") || "";

      voteForm.hidden = true;
      if (!voteConfirmation) return;
      voteConfirmation.hidden = false;

      var heading = voteConfirmation.querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      voteConfirmation.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ----------------------------------------------------- copy profile link */
  var copyProfileLink = document.getElementById("copyProfileLink");
  if (copyProfileLink) {
    copyProfileLink.addEventListener("click", function () {
      var label = document.getElementById("copyProfileLabel");
      var showCopied = function () {
        if (!label) return;
        label.textContent = "Copied";
        window.setTimeout(function () { label.textContent = "Copy link"; }, 1800);
      };
      var showFailed = function () {
        if (label) label.textContent = "Copy failed";
        window.prompt("Copy this profile link:", window.location.href);
        window.setTimeout(function () { if (label) label.textContent = "Copy link"; }, 1800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(window.location.href).then(showCopied).catch(showFailed);
      } else {
        var temp = document.createElement("textarea");
        temp.value = window.location.href;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showCopied();
        } catch (error) {
          showFailed();
        }
        document.body.removeChild(temp);
      }
    });
  }

  /* --------------------------------------------------- profile section nav */
  var profileNavLinks = Array.prototype.slice.call(document.querySelectorAll("[data-profile-nav]"));
  if (profileNavLinks.length) {
    var profileSections = profileNavLinks.map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    }).filter(Boolean);

    var activeProfileNavId = null;
    var setProfileNavActive = function (id) {
      profileNavLinks.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("bg-navy-900", active);
        link.classList.toggle("text-white", active);
        link.classList.toggle("text-slate-600", !active);
        link.classList.toggle("shadow-sm", active);
        if (active) {
          link.setAttribute("aria-current", "location");
          if (activeProfileNavId !== id) {
            var nav = link.parentElement;
            var navRect = nav.getBoundingClientRect();
            var linkRect = link.getBoundingClientRect();
            var margin = 16;
            if (linkRect.left < navRect.left + margin || linkRect.right > navRect.right - margin) {
              var targetLeft = nav.scrollLeft + (linkRect.left - navRect.left) - ((nav.clientWidth - link.offsetWidth) / 2);
              nav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
            }
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
      activeProfileNavId = id;
    };

    var profileNavTicking = false;
    var updateProfileNav = function () {
      profileNavTicking = false;
      var offset = 170;
      var current = profileSections[0];
      profileSections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= offset) current = section;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = profileSections[profileSections.length - 1];
      }
      if (current) setProfileNavActive(current.id);
    };

    window.addEventListener("scroll", function () {
      if (!profileNavTicking) {
        profileNavTicking = true;
        window.requestAnimationFrame(updateProfileNav);
      }
    }, { passive: true });

    var profileNavOffset = 144;
    profileNavLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var target = document.getElementById(link.getAttribute("href").slice(1));
        if (!target) return;
        event.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - profileNavOffset,
          behavior: "auto"
        });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#" + target.id);
        }
        setProfileNavActive(target.id);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });

    if (window.location.hash) {
      var profileHashTarget = document.getElementById(window.location.hash.slice(1));
      if (profileHashTarget && profileSections.indexOf(profileHashTarget) !== -1) {
        window.requestAnimationFrame(function () {
          window.scrollTo({
            top: profileHashTarget.getBoundingClientRect().top + window.scrollY - profileNavOffset,
            behavior: "auto"
          });
        });
      }
    }

    window.addEventListener("resize", updateProfileNav);
    updateProfileNav();
  }

  /* ----------------------------------------------- profile event filters */
  var eventFilterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-event-filter]"));
  var eventRows = Array.prototype.slice.call(document.querySelectorAll("[data-event-group]"));
  if (eventFilterButtons.length && eventRows.length) {
    eventFilterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var group = button.getAttribute("data-event-filter");
        eventFilterButtons.forEach(function (other) {
          var active = other === button;
          other.setAttribute("aria-pressed", active ? "true" : "false");
          other.classList.toggle("bg-navy-900", active);
          other.classList.toggle("text-white", active);
          other.classList.toggle("shadow-sm", active);
          other.classList.toggle("text-slate-600", !active);
          other.classList.toggle("hover:bg-slate-100", !active);
        });
        eventRows.forEach(function (row) {
          row.hidden = group !== "all" && row.getAttribute("data-event-group") !== group;
        });
      });
    });
  }

  /* --------------------------------------------------------- back to top */
  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    var toggleBackToTop = function () {
      backToTop.hidden = window.scrollY < 700;
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleBackToTop();
  }

  /* -------------------------------------------------- correction request */
  var correctionForm = document.getElementById("correctionForm");
  if (correctionForm) {
    var correctionSuccess = document.getElementById("correctionSuccess");
    correctionForm.addEventListener("submit", function (event) {
      event.preventDefault();
      correctionForm.hidden = true;
      if (!correctionSuccess) return;
      correctionSuccess.hidden = false;
      correctionSuccess.setAttribute("tabindex", "-1");
      correctionSuccess.focus({ preventScroll: true });
    });
  }
})();

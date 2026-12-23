(function () {
    // Disable submit buttons and reveal spinner to prevent duplicate form submissions.
    document.querySelectorAll("form[data-lm-loading]").forEach(function (form) {
        form.addEventListener("submit", function () {
            if (typeof window.jQuery !== "undefined" && window.jQuery(form).data("validator")) {
                if (!window.jQuery(form).valid()) {
                    return;
                }
            } else if (!form.checkValidity()) {
                return;
            }

            const btn = form.querySelector("button[type='submit']");
            if (!btn || btn.disabled) {
                return;
            }

            btn.disabled = true;
            const spinner = btn.querySelector("[data-lm-spinner]");
            const label = btn.querySelector("[data-lm-label]");
            if (spinner) {
                spinner.classList.remove("d-none");
            }
            if (label && btn.dataset.loadingText) {
                label.textContent = btn.dataset.loadingText;
            }
        });
    });

    // Show loading spinner on refresh link click.
    document.querySelectorAll("[data-lm-refresh]").forEach(function (link) {
        link.addEventListener("click", function () {
            const spinner = link.querySelector("[data-lm-spinner]");
            const icon = link.querySelector("[data-lm-icon]");
            if (spinner) {
                spinner.classList.remove("d-none");
            }
            if (icon) {
                icon.classList.add("d-none");
            }
            link.classList.add("disabled");
            link.setAttribute("aria-disabled", "true");
        });
    });

    // Reward image fallback to inline SVG when remote image fails to load.
    document.querySelectorAll("img[data-lm-reward-img]").forEach(function (img) {
        img.addEventListener("error", function () {
            img.classList.add("d-none");
            const fallback = img.parentElement && img.parentElement.querySelector("[data-lm-reward-fallback]");
            if (fallback) {
                fallback.classList.remove("d-none");
            }
        });
    });

    // Celebrate when the points balance is higher than the last time this page was open in this tab.
    const pointsCard = document.querySelector("[data-lm-points]");
    if (pointsCard) {
        const pointsNow = Number(pointsCard.dataset.lmPoints);
        const pointsBefore = sessionStorage.getItem("loyalman_last_points");
        if (pointsBefore !== null && pointsNow > Number(pointsBefore)) {
            window.LoyalFx.setMood(document.querySelector("[data-lm-host]"), "happy", 2600);
            setTimeout(window.LoyalFx.party, 900);
        }
        sessionStorage.setItem("loyalman_last_points", String(pointsNow));
    } else if (document.querySelector("input[type='password']")) {
        // Back on the login page: forget the old balance so the next customer starts fresh.
        sessionStorage.removeItem("loyalman_last_points");
    }

    // Rewards status filter tabs (All with status separators vs single status view).
    const filterButtons = document.querySelectorAll("[data-reward-filter]");
    const rewardGroups = document.querySelectorAll("[data-reward-group]");
    const emptyFilterBox = document.querySelector("[data-reward-filter-empty]");
    const emptyFilterText = document.querySelector("[data-reward-filter-empty-text]");

    if (filterButtons.length > 0) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const selected = btn.dataset.rewardFilter || "All";

                filterButtons.forEach(function (b) {
                    const isCurrent = b === btn;
                    b.classList.toggle("active", isCurrent);
                    b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
                });

                let visibleCount = 0;

                rewardGroups.forEach(function (group) {
                    const groupStatus = group.dataset.rewardGroup || "";
                    const separator = group.querySelector("[data-reward-separator]");
                    const isAll = selected.toLowerCase() === "all";
                    const matches = isAll || groupStatus.toLowerCase() === selected.toLowerCase();

                    group.classList.toggle("d-none", !matches);
                    if (separator) {
                        separator.classList.toggle("d-none", !isAll);
                    }
                    if (matches) {
                        visibleCount++;
                    }
                });

                if (emptyFilterBox) {
                    emptyFilterBox.classList.toggle("d-none", visibleCount > 0);
                    if (visibleCount === 0 && emptyFilterText) {
                        emptyFilterText.textContent = selected.toLowerCase() === "all"
                            ? "No rewards available yet."
                            : "No " + selected + " rewards available right now.";
                    }
                }
            });
        });
    }
})();

// LoyalMan Admin Portal — Client-side UX helpers
// Handles anti-double-submit spinners, delete confirmation modals, and real-time table search.

document.addEventListener("DOMContentLoaded", function () {
    initSubmitProtection();
    initDeleteConfirmation();
    initLiveTableSearch();
    initRingmaster();
    initTicketPreview();
});

// Restore locked buttons if the user navigates back using the browser Back button.
window.addEventListener("pageshow", function () {
    resetSubmitButtons();
});

// Prevents double form submission by disabling the submit button and showing a spinner.
// Apply data-loading-form="true" on any <form>, and optional data-loading-text="..." on its submit button.
function initSubmitProtection() {
    var forms = document.querySelectorAll('form[data-loading-form="true"]');

    for (var i = 0; i < forms.length; i++) {
        var form = forms[i];

        form.addEventListener("submit", function (event) {
            var currentForm = event.currentTarget;

            // Stop if jQuery unobtrusive validation reports invalid fields.
            if (typeof window.jQuery === "function") {
                var $form = window.jQuery(currentForm);
                if ($form.data("validator") && !$form.valid()) {
                    return;
                }
            }

            // Stop if browser HTML5 validation reports invalid fields.
            if (typeof currentForm.checkValidity === "function" && !currentForm.checkValidity()) {
                return;
            }

            // Skip if this form still needs the user to confirm in the delete modal first.
            if (currentForm.hasAttribute("data-confirm-delete") && currentForm.dataset.confirmed !== "true") {
                return;
            }

            var submitButton = currentForm.querySelector('button[type="submit"]');
            if (!submitButton) {
                return;
            }

            // Block duplicate clicks if the form is already submitting.
            if (submitButton.disabled) {
                event.preventDefault();
                return;
            }

            setButtonLoadingState(submitButton, submitButton.dataset.loadingText || "Saving...");
        });
    }
}

// Switches a button into a disabled loading state with a Bootstrap spinner.
function setButtonLoadingState(button, loadingText) {
    if (!button.dataset.originalHtml) {
        button.dataset.originalHtml = button.innerHTML;
    }

    button.disabled = true;
    button.innerHTML = "";

    var spinner = document.createElement("span");
    spinner.className = "spinner-border spinner-border-sm me-2";
    spinner.setAttribute("role", "status");
    spinner.setAttribute("aria-hidden", "true");

    var label = document.createTextNode(loadingText);
    button.appendChild(spinner);
    button.appendChild(label);
}

// Re-enables any submit buttons that were disabled before leaving the page.
function resetSubmitButtons() {
    var buttons = document.querySelectorAll("button[data-original-html]");

    for (var i = 0; i < buttons.length; i++) {
        var button = buttons[i];
        button.innerHTML = button.dataset.originalHtml;
        button.disabled = false;
    }
}

// Intercepts delete forms with data-confirm-delete="true" and opens the shared confirmation modal.
// Set data-confirm-message="Are you sure you want to delete ...?" on the <form> for a custom message.
function initDeleteConfirmation() {
    var modalElement = document.getElementById("lmConfirmDeleteModal");
    var messageElement = document.getElementById("lmConfirmDeleteMessage");
    var confirmButton = document.getElementById("lmConfirmDeleteButton");

    if (!modalElement || !messageElement || !confirmButton) {
        return;
    }

    var pendingDeleteForm = null;
    var deleteForms = document.querySelectorAll('form[data-confirm-delete="true"]');

    // Show the confirmation modal instead of immediately submitting the delete form.
    for (var i = 0; i < deleteForms.length; i++) {
        deleteForms[i].addEventListener("submit", function (event) {
            var currentForm = event.currentTarget;

            if (currentForm.dataset.confirmed === "true") {
                return;
            }

            event.preventDefault();
            pendingDeleteForm = currentForm;

            var customMessage = currentForm.dataset.confirmMessage
                || "Are you sure you want to delete this record? This action cannot be undone.";
            messageElement.textContent = customMessage;

            var modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalElement);
            modalInstance.show();
        });
    }

    // Submit the pending form only after the user explicitly clicks the Confirm Delete button.
    confirmButton.addEventListener("click", function () {
        if (!pendingDeleteForm) {
            return;
        }

        // Closing the modal clears pendingDeleteForm, so keep our own copy.
        var formToSend = pendingDeleteForm;
        formToSend.dataset.confirmed = "true";
        setButtonLoadingState(confirmButton, "Deleting...");

        // With animations off, send the form straight away.
        if (document.documentElement.dataset.spice === "0") {
            formToSend.submit();
            return;
        }

        // Otherwise let the row fall off the table first, then send the form.
        window.bootstrap.Modal.getOrCreateInstance(modalElement).hide();
        formToSend.closest("tr").classList.add("is-falling");
        setTimeout(function () { formToSend.submit(); }, 600);
    });

    // Clear the pending form reference if the user cancels or closes the modal.
    modalElement.addEventListener("hidden.bs.modal", function () {
        pendingDeleteForm = null;
    });
}

// Enables instant, real-time filtering on tables as the admin types (no Enter key needed).
// When the input is empty, all rows are displayed automatically.
function initLiveTableSearch() {
    var searchInputs = document.querySelectorAll("input[data-live-search-target]");

    for (var i = 0; i < searchInputs.length; i++) {
        var input = searchInputs[i];

        // Filter immediately on every keystroke, paste, or clear action.
        input.addEventListener("input", function (event) {
            applyTableFilter(event.currentTarget);
        });

        // Keep Enter from reloading the page so all records remain ready for instant filtering.
        var parentForm = input.closest("form");
        if (parentForm) {
            parentForm.addEventListener("submit", function (event) {
                event.preventDefault();
                var formInput = event.currentTarget.querySelector("input[data-live-search-target]");
                if (formInput) {
                    applyTableFilter(formInput);
                }
            });
        }

        // Wire up the Clear button (if present) to reset the search box and restore all rows.
        if (input.dataset.liveClearTarget) {
            var clearButton = document.querySelector(input.dataset.liveClearTarget);
            if (clearButton) {
                clearButton.addEventListener("click", function (event) {
                    var button = event.currentTarget;
                    var targetInput = document.querySelector(button.dataset.liveSearchInput);
                    if (!targetInput) {
                        return;
                    }

                    // If the page was originally loaded with a server-side ?search= query, reload the full list.
                    if (window.location.search.toLowerCase().indexOf("search=") !== -1 && button.dataset.resetUrl) {
                        window.location.href = button.dataset.resetUrl;
                        return;
                    }

                    targetInput.value = "";
                    applyTableFilter(targetInput);
                    targetInput.focus();
                });
            }
        }

        // Run once on initial page load so button visibility and counts are in sync.
        applyTableFilter(input);
    }
}

// Filters table rows matching input's keyword, updates live counts/points, and toggles the empty state.
function applyTableFilter(input) {
    var tableSelector = input.dataset.liveSearchTarget;
    var table = tableSelector ? document.querySelector(tableSelector) : null;
    var keyword = input.value.trim().toLowerCase();

    // Show the Clear button only while there is text in the search box.
    if (input.dataset.liveClearTarget) {
        var clearButton = document.querySelector(input.dataset.liveClearTarget);
        if (clearButton) {
            if (keyword.length > 0) {
                clearButton.classList.remove("d-none");
            } else {
                clearButton.classList.add("d-none");
            }
        }
    }

    if (!table) {
        return;
    }

    var rows = table.querySelectorAll("tbody tr[data-search-text]");
    var visibleCount = 0;
    var visiblePoints = 0;

    // Show every row when keyword is empty; otherwise show only rows containing the keyword.
    for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var searchText = (row.dataset.searchText || "").toLowerCase();
        var isMatch = keyword === "" || searchText.indexOf(keyword) !== -1;

        if (isMatch) {
            row.style.display = "";
            visibleCount++;

            if (row.dataset.points) {
                var rowPoints = parseFloat(row.dataset.points);
                if (!isNaN(rowPoints)) {
                    visiblePoints += rowPoints;
                }
            }
        } else {
            row.style.display = "none";
        }
    }

    // Update the live "Showing X of Y" counter.
    if (input.dataset.liveCountTarget) {
        var countElement = document.querySelector(input.dataset.liveCountTarget);
        if (countElement) {
            countElement.textContent = String(visibleCount);
        }
    }

    // Update the live total points badge (used on Point Records).
    if (input.dataset.livePointsTarget) {
        var pointsElement = document.querySelector(input.dataset.livePointsTarget);
        if (pointsElement) {
            var formattedPoints = Number.isInteger(visiblePoints)
                ? String(visiblePoints)
                : String(Math.round(visiblePoints * 100) / 100);
            pointsElement.textContent = (visiblePoints > 0 ? "+" : "") + formattedPoints + " pts";
        }
    }

    // Toggle the live empty-state banner when no rows match the typed search keyword.
    if (input.dataset.liveEmptyTarget) {
        var emptyElement = document.querySelector(input.dataset.liveEmptyTarget);
        var tableContainer = table.closest(".table-responsive");

        if (emptyElement) {
            if (visibleCount === 0 && rows.length > 0) {
                emptyElement.classList.remove("d-none");
                if (tableContainer) {
                    tableContainer.classList.add("d-none");
                }
            } else {
                emptyElement.classList.add("d-none");
                if (tableContainer) {
                    tableContainer.classList.remove("d-none");
                }
            }
        }
    }
}

// What the ringmaster imp in the sidebar can say, per section (Home uses the fallback list).
var RINGMASTER_QUIPS = {
    Members: ["So many mouths to feed!", "I know what they all ordered.", "Roll call! Who is hungry?"],
    PointRecords: ["Points? I count them in curry puffs.", "Every ringgit, one point.", "I licked these records. All real."],
    Rewards: ["Give them free food. Do it.", "More vouchers, more chaos!", "I want the ketupat one."],
    Home: ["Step right up!", "Who let you run the circus?", "Go on, poke me again."]
};

// Shows a remark in the sidebar bubble, and a different one each time the imp is poked.
function initRingmaster() {
    var ringmaster = document.querySelector(".lm-ringmaster");
    if (!ringmaster) {
        return;
    }

    var bubble = ringmaster.querySelector("[data-lm-quip]");
    var quips = RINGMASTER_QUIPS[ringmaster.dataset.room] || RINGMASTER_QUIPS.Home;
    var current = Math.floor(Math.random() * quips.length);
    bubble.textContent = quips[current];

    ringmaster.querySelector(".lm-imp").addEventListener("click", function () {
        current = (current + 1) % quips.length;
        bubble.textContent = quips[current];

        // Restart the pop animation by removing it, forcing a redraw, and putting it back.
        bubble.style.animation = "none";
        void bubble.offsetWidth;
        bubble.style.animation = "";
    });
}

// Copies what the admin types in the voucher or reward form onto the swinging preview ticket.
function initTicketPreview() {
    var preview = document.querySelector("[data-lm-ticket-preview]");
    if (!preview) {
        return;
    }

    var form = document.querySelector(".lm-form-stage form");
    var ticket = preview.querySelector(".lm-preview-ticket");
    var valueBox = preview.querySelector("[data-preview-value]");

    // Vouchers show their discount, and rewards show how many points they cost.
    var valueField = form.querySelector('[name="DiscountAmount"]') || form.querySelector('[name="Point"]');
    var valueSuffix = valueField.name === "Point" ? " pts" : "";

    // Redraws the ticket from the current form values.
    function updatePreview() {
        var newValue = valueField.value.trim() === "" ? "?" : valueField.value.trim() + valueSuffix;

        if (valueBox.textContent !== newValue) {
            valueBox.textContent = newValue;
            valueBox.classList.remove("is-bumped");
            void valueBox.offsetWidth;
            valueBox.classList.add("is-bumped");
        }

        preview.querySelector("[data-preview-name]").textContent = form.querySelector('[name="Name"]').value || "Name your masterpiece";
        preview.querySelector("[data-preview-text]").textContent = form.querySelector('[name="Description"]').value || "Describe it until they drool.";

        // Date inputs give "yyyy-MM-dd", which can be compared as plain text.
        var expiry = form.querySelector('[name="ExpireDate"]').value;
        var now = new Date();
        var today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
        preview.querySelector("[data-preview-date]").textContent = expiry === "" ? "Pick an expiry date" : "Use by " + expiry.split("-").reverse().join("/");
        ticket.classList.toggle("is-expired", expiry !== "" && expiry < today);
    }

    form.addEventListener("input", updatePreview);
    updatePreview();
}

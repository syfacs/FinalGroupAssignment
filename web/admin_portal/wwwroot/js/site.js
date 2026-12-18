// LoyalMan Admin Portal — Client-side UX helpers
// Keeps form submissions safe against double-clicks and confirms delete actions.

document.addEventListener("DOMContentLoaded", function () {
    initSubmitProtection();
    initDeleteConfirmation();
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

        pendingDeleteForm.dataset.confirmed = "true";
        setButtonLoadingState(confirmButton, "Deleting...");
        pendingDeleteForm.submit();
    });

    // Clear the pending form reference if the user cancels or closes the modal.
    modalElement.addEventListener("hidden.bs.modal", function () {
        pendingDeleteForm = null;
    });
}

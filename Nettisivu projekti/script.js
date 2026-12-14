/* Avuksi – sivuston omat JavaScript-toiminnot */

/*
 * Lomakkeiden tarkistus ja lähetys.
 * Kun lomake lähetetään, selain tarkistaa pakolliset kentät.
 * Virheelliset kentät korostetaan ja kursori siirretään ensimmäiseen virheeseen.
 * Kun kaikki on kunnossa, lomake piilotetaan ja näytetään vahvistusviesti.
 *
 * Tietojen lähettäminen palvelimelle: lisää lomakkeelle data-endpoint-attribuutti
 * (esim. Formspree-osoite), niin tiedot lähetetään sinne.
 */
document.querySelectorAll(".avuksi-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            var firstInvalid = form.querySelector("input:invalid, select:invalid, textarea:invalid");
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return;
        }

        var success = form.querySelector(".form-success");
        var endpoint = form.getAttribute("data-endpoint");

        function showSuccess() {
            Array.prototype.forEach.call(form.children, function (child) {
                if (child !== success) {
                    child.hidden = true;
                }
            });
            success.hidden = false;
            success.focus();
            success.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        if (endpoint) {
            fetch(endpoint, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            }).then(function (response) {
                if (response.ok) {
                    showSuccess();
                } else {
                    alertError();
                }
            }).catch(alertError);
        } else {
            showSuccess();
        }

        function alertError() {
            var error = form.querySelector(".form-error");
            if (error) {
                error.hidden = false;
            }
        }
    });
});

/* Merkkilaskuri tilanteen kuvaukselle */
var description = document.getElementById("description");
var counter = document.getElementById("descriptionCounter");

if (description && counter) {
    description.addEventListener("input", function () {
        counter.textContent = description.value.length + " / " + description.maxLength;
    });
}

/* Määräajan päivämääräkenttä näytetään vain, kun käyttäjä valitsee "Kyllä" */
var deadlineWrap = document.getElementById("deadlineDateWrap");

if (deadlineWrap) {
    document.querySelectorAll("input[name='deadline']").forEach(function (radio) {
        radio.addEventListener("change", function () {
            deadlineWrap.hidden = radio.value !== "kylla";
        });
    });
}

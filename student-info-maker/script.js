const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzL873kYYCnKyxUN8XteBfixV9DZSe4m1Za-IxR0lAAPeT-9hgchI7aOoPhib-i2gq2Dw/exec";
const form = document.getElementById("studentForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const photoFile = fd.get("photo");

    const processSubmission = async (studentData) => {
      // Save locally for printable sheet (for barcode + sheet.html)
      localStorage.setItem("studentData", JSON.stringify(studentData));

      try {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors", // <-- fix CORS issue
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(studentData),
        });

        alert("Data submitted successfully!");
      } catch (err) {
        console.error("Failed to save to Google Sheets:", err);
        alert("Failed to save data. Check the console for details.");
      }

      // Redirect to the student sheet page
      window.location.href = "sheet.html";
    };

    if (photoFile && photoFile.size > 0) {
      const reader = new FileReader();
      reader.onload = function (event) {
        data.photo = event.target.result; // Base64 for upload
        processSubmission(data);
      };
      reader.readAsDataURL(photoFile);
    } else {
      data.photo = "null";
      processSubmission(data);
    }
  });
}

// Photo preview logic
const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photo-preview");
const photoStatus = document.getElementById("photo-status");

if (photoInput) {
  photoInput.addEventListener("change", function () {
    const file = this.files[0];
    photoPreview.innerHTML = "";

    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const img = document.createElement("img");
        img.src = e.target.result;
        photoPreview.appendChild(img);
      };
      reader.readAsDataURL(file);

      photoStatus.textContent = "1 photo added";
      photoStatus.style.color = "#4CAF50";
    } else {
      photoPreview.innerHTML = '<span class="no-photo">No photo selected</span>';
      photoStatus.textContent = "";
    }
  });
}

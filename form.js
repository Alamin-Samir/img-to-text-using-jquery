$(function() {
  $("#extractBtn").click(function() {
    const file = $("#imageInput")[0].files[0];
    const $output = $("#output");

    if (!file) {
      $output.text("Please select an image.");
      return;
    }

    Tesseract.recognize(file, "eng")
      .then(({ data }) => $output.text(data.text))
      .catch(err => $output.text("Error: " + err.message));
  });
});

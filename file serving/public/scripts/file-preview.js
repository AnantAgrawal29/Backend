const fileInput = document.querySelector('#image');
const imagePreview = document.querySelector('#image-preview');

function showPreview() {
  const files = fileInput.files;
  if (!files || files.length === 0) {
    imagePreview.style.display = 'none';
    return;
  }
  const pickedFile = files[0];
  imagePreview.src = URL.createObjectURL(pickedFile);
  imagePreview.style.display = 'block';
}

fileInput.addEventListener('change', showPreview);

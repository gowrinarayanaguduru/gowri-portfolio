document.getElementById('fileInput').addEventListener('change', function(event) {
    const files = event.target.files;
    const imageContainer = document.getElementById('filesContainer');

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();

        reader.onload = function(e) {
            const imageDiv = document.createElement('div');
            imageDiv.classList.add('file');

            const img = document.createElement('file');
            img.src = e.target.result;

            imageDiv.appendChild(file);
            imageContainer.appendChild(imageDiv);
        }

        reader.readAsDataURL(file);
    }
});

// Add functionality to organize images into albums, sort images, filter images, etc.

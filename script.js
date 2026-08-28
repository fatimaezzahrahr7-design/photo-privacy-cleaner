const photoInput = document.getElementById('photoInput');
const resultsDiv = document.getElementById('results');
const metadataList = document.getElementById('metadataList');
const downloadBtn = document.getElementById('downloadBtn');
const previewImg = document.getElementById('previewImg');

let cleanedImageURL = null;

photoInput.addEventListener('change', function (event) {
  const file = event.target.files[0];
  if (!file) return;

  // Show a live preview of the selected photo
  previewImg.src = URL.createObjectURL(file);
  previewImg.classList.remove('hidden');

  EXIF.getData(file, function () {
    const allTags = EXIF.getAllTags(this);
    displayMetadata(allTags);
  });

  cleanImage(file);
});

function displayMetadata(tags) {
  metadataList.innerHTML = '';

  let foundAny = false;

  // Handle GPS separately, since it needs conversion to be readable
  if (tags.GPSLatitude && tags.GPSLongitude) {
    foundAny = true;
    const lat = convertDMSToDecimal(tags.GPSLatitude, tags.GPSLatitudeRef);
    const lon = convertDMSToDecimal(tags.GPSLongitude, tags.GPSLongitudeRef);

    const line = document.createElement('p');
    line.innerHTML = `📍 Location: <a href="https://maps.google.com/?q=${lat},${lon}" target="_blank">${lat.toFixed(5)}, ${lon.toFixed(5)}</a>`;
    metadataList.appendChild(line);
  }

  const otherTags = {
    Make: 'Camera Brand',
    Model: 'Camera Model',
    DateTime: 'Date Taken',
    Software: 'Software Used'
  };

  for (const key in otherTags) {
    if (tags[key]) {
      foundAny = true;
      const line = document.createElement('p');
      line.textContent = `${otherTags[key]}: ${tags[key]}`;
      metadataList.appendChild(line);
    }
  }

  if (!foundAny) {
    const line = document.createElement('p');
    line.textContent = '✅ No hidden location or device data found in this photo.';
    metadataList.appendChild(line);
  } else {
    const warning = document.createElement('p');
    warning.style.color = '#b91c1c';
    warning.style.fontWeight = 'bold';
    warning.textContent = '⚠️ This photo contains hidden data. Download the cleaned version below before sharing it.';
    metadataList.appendChild(warning);
  }

  resultsDiv.classList.remove('hidden');
}

// Converts GPS degrees/minutes/seconds format into a normal decimal coordinate
function convertDMSToDecimal(dms, ref) {
  let decimal = dms[0] + dms[1] / 60 + dms[2] / 3600;
  if (ref === 'S' || ref === 'W') {
    decimal = decimal * -1;
  }
  return decimal;
}

function cleanImage(file) {
  const reader = new FileReader();

  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(function (blob) {
        cleanedImageURL = URL.createObjectURL(blob);
      }, file.type);
    };
    img.src = e.target.result;
  };

  reader.readAsDataURL(file);
}

downloadBtn.addEventListener('click', function () {
  if (!cleanedImageURL) return;
  const a = document.createElement('a');
  a.href = cleanedImageURL;
  a.download = 'cleaned-photo.jpg';
  a.click();
});
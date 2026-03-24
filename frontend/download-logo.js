import fs from 'fs';
import https from 'https';

const url = "https://www.lpu.in/images/logo/logo.svg";
const file = fs.createWriteStream("public/lpu-logo.svg");

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': '*/*'
  }
};

https.get(url, options, function(response) {
  if (response.statusCode === 200) {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download completed. File size:', fs.statSync("public/lpu-logo.svg").size);
    });
  } else {
    console.error(`Failed to download. Status code: ${response.statusCode}`);
  }
}).on('error', function(err) {
  fs.unlink("public/lpu-logo.svg", () => {}); // Delete the file async.
  console.error("Error: ", err.message);
});

const fs = require("fs");
const path = require("path");
const https = require("https");
const { URL } = require("url");

const fontsDir = path.join(process.cwd(), "public", "fonts");

// Ensure fonts directory exists
if (!fs.existsSync(fontsDir)) {
  fs.mkdirSync(fontsDir, { recursive: true });
}

const fonts = [
  {
    name: "Roboto-Regular.ttf",
    url: "https://github.com/googlefonts/roboto/raw/main/src/hinted/Roboto-Regular.ttf",
  },
  {
    name: "Roboto-Bold.ttf",
    url: "https://github.com/googlefonts/roboto/raw/main/src/hinted/Roboto-Bold.ttf",
  },
];

function downloadFontRecursive(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Handle redirects (301, 302, 307, 308)
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        const redirectUrl = new URL(response.headers.location, url).toString();
        downloadFontRecursive(redirectUrl, dest).then(resolve).catch(reject);
      } else if (response.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
        file.on("error", (err) => {
          fs.unlink(dest, () => {});
          reject(err);
        });
      } else {
        reject(new Error(`Failed to download: Status ${response.statusCode} for ${url}`));
      }
    }).on("error", reject);
  });
}

async function main() {
  try {
    for (const font of fonts) {
      const dest = path.join(fontsDir, font.name);
      console.log(`Downloading ${font.name} to ${dest}...`);
      await downloadFontRecursive(font.url, dest);
      console.log(`Successfully downloaded ${font.name}`);
    }
    console.log("All fonts downloaded successfully!");
  } catch (error) {
    console.error("Error downloading fonts:", error);
  }
}

main();

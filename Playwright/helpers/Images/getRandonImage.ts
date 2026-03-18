import fs from 'fs';
import path from 'path';

const localPath = path.resolve(__dirname, 'temp.jpg');

const APPLICATION_ID = process.env.UNSPLASH_APPLICATION_ID || '826410';
const ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || "u8AFOj7RfkPRm9wh6Bls0hRNwoBW61lDxAENQPw1uNE";
const SECRET_KEY = process.env.UNSPLASH_SECRET_KEY|| "FcmE4xbUTUN03TRNl95d9Swe6YqgsLs9LEgRX7VzSec";

const redirecturi= "urn:ietf:wg:oauth:2.0:oob"



async function getRandomImage({ query }: { query: string }): Promise<string> {
  if (!ACCESS_KEY) {
    throw new Error('UNSPLASH_ACCESS_KEY environment variable is not set');
  }

  const response = await fetch(`https://api.unsplash.com/photos/random?count=1&query=${query}`, {
    headers: {
      "Authorization": `Client-ID ${ACCESS_KEY}`
    }
  });

  const data = await response.json();
  
  if (!data || !data[0] || !data[0].urls) {
    throw new Error('Failed to fetch random image');
  }

  const imageURI = data[0].urls.full;
  const image = await fetch(imageURI);
  const imageBuffer = await image.arrayBuffer();
  fs.writeFileSync(localPath, Buffer.from(imageBuffer));
  
  return imageURI;
}

export { getRandomImage };

import fs from 'fs';

// Read stationCoords.js (it has export default or something)
const content = fs.readFileSync('c:/Users/deshp/OneDrive/Desktop/serious/walletwise/frontend/src/utils/stationCoords.js', 'utf8');

// Just print the first 10 keys
const match = content.match(/["']?([A-Za-z0-9_\s\(\)-]+)["']?\s*:\s*\[[0-9\.\-]+\s*,\s*[0-9\.\-]+\]/g);
if (match) {
    console.log("Found keys like:");
    console.log(match.slice(0, 10));
} else {
    console.log("Could not parse keys.");
}

import fs from "fs"
import path from "path";

interface UserData {
  name: string;
  pass: string;
}

function getRandomString(length = 6): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function getRandom4DigitNumber(): number {
  return Math.floor(1000 + Math.random() * 9000); // ensures 4 digits
}

const filePath = path.resolve(__dirname, '../userdata.json');

function readUserData(): UserData[] {
  if (!fs.existsSync(filePath)) return []; // Return an empty array if file doesn't exist
  
  const content = fs.readFileSync(filePath, 'utf8').trim();
  if (!content) return []; // Empty file = treat as empty array
  
  try {
    return JSON.parse(content) as UserData[]; // Parse and return the array
  } catch (err) {
    console.warn('userdata.json is invalid. Returning empty array.');
    return []; // Return empty array on error
  }
}

function saveData(value: string, pass: string): void {
  const data = readUserData();
  data.push({ name: value, pass: pass }); // Add new value to the array
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2)); // Save the array to the file
}

// Load all data (returns the entire array)
function loadData(): UserData[] {
  return readUserData(); // Return the entire array
}

// Load last element of the array
function loadLastData(): UserData | undefined {
  const data = readUserData();
  return data[data.length - 1]; // Return the last element in the array
}




export { getRandom4DigitNumber, getRandomString, loadLastData, loadData, saveData };




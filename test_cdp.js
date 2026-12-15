const http = require('http');
const { spawn } = require('child_process');

async function main() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--no-sandbox',
    'http://127.0.0.1:5173/'
  ]);

  await new Promise(r => setTimeout(r, 2000));

  // Get WebSocket URL
  http.get('http://127.0.0.1:9223/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const list = JSON.parse(data);
        console.log('Pages:', list);
      } catch (e) {
        console.error(e);
      } finally {
        chrome.kill();
      }
    });
  }).on('error', (err) => {
    console.error('HTTP Error:', err.message);
    chrome.kill();
  });
}

main();

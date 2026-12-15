const http = require('http');
const { spawn } = require('child_process');

async function main() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--window-size=1280,900',
    '--no-sandbox',
    'http://127.0.0.1:5173/'
  ]);

  await new Promise(r => setTimeout(r, 2500));

  http.get('http://127.0.0.1:9223/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const list = JSON.parse(data);
        const page = list.find(p => p.type === 'page');
        if (!page) {
          console.log('No page found');
          chrome.kill();
          return;
        }

        const ws = new WebSocket(page.webSocketDebuggerUrl);
        let id = 1;
        function send(method, params = {}) {
          return new Promise((resolve) => {
            const msgId = id++;
            const handler = (evt) => {
              const res = JSON.parse(evt.data);
              if (res.id === msgId) {
                ws.removeEventListener('message', handler);
                resolve(res.result);
              }
            };
            ws.addEventListener('message', handler);
            ws.send(JSON.stringify({ id: msgId, method, params }));
          });
        }

        ws.onopen = async () => {
          await send('Runtime.enable');
          
          // Evaluate card positions
          const evalRes = await send('Runtime.evaluate', {
            expression: `
              (() => {
                const slots = Array.from(document.querySelectorAll('.stack-card-slot'));
                return slots.map((s, i) => {
                  const rect = s.getBoundingClientRect();
                  const style = window.getComputedStyle(s);
                  return {
                    index: i,
                    top: rect.top,
                    bottom: rect.bottom,
                    height: rect.height,
                    position: style.position,
                    stickyTop: style.top,
                    marginBottom: style.marginBottom
                  };
                });
              })()
            `,
            returnByValue: true
          });
          console.log('Initial slots:', JSON.stringify(evalRes?.result?.value, null, 2));

          const styleRes = await send('Runtime.evaluate', {
            expression: `
              (() => {
                const c = document.querySelector('.stacking-cards-container');
                return {
                  paddingBottom: window.getComputedStyle(c).paddingBottom,
                  height: c.getBoundingClientRect().height
                };
              })()
            `,
            returnByValue: true
          });
          console.log('Container computed style:', styleRes?.result?.value);

          await new Promise(r => setTimeout(r, 1000));

          for (let scrollY of [3200, 3450, 3600, 3800, 4000, 4200, 4500]) {
            await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${scrollY})` });
            await new Promise(r => setTimeout(r, 400));
            const scrollRes = await send('Runtime.evaluate', {
              expression: `
                (() => {
                  const slots = Array.from(document.querySelectorAll('.stack-card-slot'));
                  return {
                    scrollY: window.scrollY,
                    slots: slots.map((s, i) => {
                      const r = s.getBoundingClientRect();
                      return { index: i, top: Math.round(r.top), bottom: Math.round(r.bottom) };
                    })
                  };
                })()
              `,
              returnByValue: true
            });
            console.log(`scrollY ${scrollY}:`, JSON.stringify(scrollRes?.result?.value));
          }

          ws.close();
          chrome.kill();
        };
      } catch (e) {
        console.error(e);
        chrome.kill();
      }
    });
  }).on('error', (err) => {
    console.error('HTTP Error:', err.message);
    chrome.kill();
  });
}

main();

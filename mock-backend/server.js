const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || '127.0.0.1';
const dashboardPath = path.join(__dirname, 'responses', 'home-dashboard.json');

async function readJson(filePath) {
  const body = await readFile(filePath, 'utf8');
  JSON.parse(body);
  return body;
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  });
  response.end(body);
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    sendJson(response, 204, '');
    return;
  }

  if (request.method !== 'GET') {
    sendJson(response, 405, JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  if (request.url === '/health') {
    sendJson(response, 200, JSON.stringify({ ok: true }));
    return;
  }

  if (request.url === '/api/v1/screens/home-dashboard') {
    try {
      const body = await readJson(dashboardPath);
      sendJson(response, 200, body);
    } catch (error) {
      sendJson(
        response,
        500,
        JSON.stringify({
          error: 'Unable to load home dashboard schema',
          detail: error instanceof Error ? error.message : 'Unknown error',
        }),
      );
    }
    return;
  }

  sendJson(response, 404, JSON.stringify({ error: 'Not found' }));
});

server.listen(port, host, () => {
  console.log(`Mock SDUI backend listening on http://localhost:${port}`);
  console.log(
    `Home dashboard: http://localhost:${port}/api/v1/screens/home-dashboard`,
  );
});

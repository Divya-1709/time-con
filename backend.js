const http = require('http');
const url = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (parsedUrl.pathname === '/convert' && req.method === 'GET') {
    const value = parseFloat(parsedUrl.query.value);
    const type = parsedUrl.query.type;

    let result;
    switch (type) {
      case 'cToF':
        result = (value * 9 / 5) + 32;
        break;
      case 'fToC':
        result = (value - 32) * 5 / 9;
        break;
      case 'kmToMiles':
        result = value * 0.621371;
        break;
      case 'milesToKm':
        result = value / 0.621371;
        break;
      case 'kgToPounds':
        result = value * 2.20462;
        break;
      case 'poundsToKg':
        result = value / 2.20462;
        break;
      default:
        result = 'Invalid conversion type';
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h2>Converted Result: ${result}</h2><a href="/">Back</a>`);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h2>Unit Converter</h2><form action="/convert" method="GET">
      <label>Enter Value:</label><input type="number" name="value" required><br><br>
      <label>Choose Conversion:</label>
      <select name="type" required>
        <option value="cToF">Celsius to Fahrenheit</option>
        <option value="fToC">Fahrenheit to Celsius</option>
        <option value="kmToMiles">Kilometers to Miles</option>
        <option value="milesToKm">Miles to Kilometers</option>
        <option value="kgToPounds">Kilograms to Pounds</option>
        <option value="poundsToKg">Pounds to Kilograms</option>
      </select><br><br>
      <button type="submit">Convert</button>
    </form>`);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

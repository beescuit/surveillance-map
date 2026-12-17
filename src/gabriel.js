const fs = require('node:fs');

const feed = 'https://mapa-atuacao.gabriel.com.br/locations.fixed.json';
const dataset = 'datasets/gabriel.json';

async function fetchGabrielLocations() {
  const response = await fetch(feed);
  if (!response.ok) throw new Error(`Gabriel feed returned HTTP ${response.status}`);

  const data = await response.json();
  if (!Array.isArray(data) || !data.length) throw new Error('Expected a nonempty Gabriel feed');

  const locations = new Map();
  for (const { lat, lng } of data) {
    if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lng) || Math.abs(lng) > 180) {
      throw new Error('Invalid Gabriel coordinates');
    }
    locations.set(`${lat},${lng}`, { lat, lng });
  }
  return [...locations.values()];
}

function updateSection(markdown, name, content) {
  const section = new RegExp(`<!-- ${name}:start -->.*?<!-- ${name}:end -->`, 's');
  if (!section.test(markdown)) throw new Error(`Missing README section: ${name}`);
  return markdown.replace(section, `<!-- ${name}:start -->${content}<!-- ${name}:end -->`);
}

async function main() {
  const locations = await fetchGabrielLocations();
  const json = JSON.stringify(locations, null, 2);
  const changed = !fs.existsSync(dataset) || fs.readFileSync(dataset, 'utf8') !== json;
  const original = fs.readFileSync('README.md', 'utf8');
  let readme = original;

  if (changed) {
    const count = locations.length.toLocaleString('en-US');
    const date = new Date().toISOString().slice(0, 10).split('-').reverse().join('-');
    readme = updateSection(readme, 'gabriel',
      `\nThere are currently **${count} unique camera locations** in this dataset, last updated on **${date}**.\n`);
  }

  if (process.env.GITHUB_REPOSITORY) {
    const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
    const url = `https://${owner.toLowerCase()}.github.io/${repo}/`;
    readme = updateSection(readme, 'map', ` · [Explore the interactive map](${url})`);
  }

  if (changed) {
    fs.mkdirSync('datasets', { recursive: true });
    fs.writeFileSync(dataset, json);
  }
  if (readme !== original) fs.writeFileSync('README.md', readme);
}

main();

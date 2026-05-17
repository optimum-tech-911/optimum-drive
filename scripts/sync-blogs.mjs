import fs from 'fs';
import path from 'path';

const root = process.cwd();
const sourcePath = path.join(root, 'blogs');
const outputDir = path.join(root, 'src', 'content', 'blogs');

const raw = fs.readFileSync(sourcePath, 'utf8');
const parts = raw
  .split(/={20,}\nARTICLE \d+\n\n/g)
  .map((part) => part.trim())
  .filter(Boolean);

const keyOrder = [
  'FILENAME',
  'SLUG',
  'SEO_TITLE',
  'META_DESCRIPTION',
  'PRIMARY_KEYWORD',
  'SECONDARY_KEYWORDS',
  'SEARCH_INTENT',
  'TARGET_AUDIENCE',
  'ARTICLE_TYPE',
  'INTERNAL_LINK_SUGGESTIONS',
  'FEATURED_IMAGE_IDEA',
];

function normalizeHeading(line) {
  if (line === 'FAQ' || line === 'Conclusion') {
    return `## ${line}`;
  }

  return line;
}

function isLikelyHeading(line) {
  if (!line) return false;
  if (line.startsWith('- ')) return false;
  if (line.startsWith('#')) return false;
  if (line.includes('http')) return false;
  if (line.endsWith('.') || line.endsWith('!')) return false;
  if (line.endsWith(':')) return false;
  if (line.length > 110) return false;
  if (/^[a-zàâçéèêëîïôûùüÿñæœ]/.test(line)) return false;
  return true;
}

function toMarkdownBody(lines) {
  const bodyLines = [];
  let currentList = false;
  let listLeadIn = false;
  let titleApplied = false;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    const next = lines[index + 1]?.trim() ?? '';

    if (!line) {
      if (currentList) {
        currentList = false;
      }
      listLeadIn = false;
      bodyLines.push('');
      continue;
    }

    if (!titleApplied) {
      bodyLines.push(`# ${line}`);
      bodyLines.push('');
      titleApplied = true;
      continue;
    }

    if (line === 'FAQ' || line === 'Conclusion') {
      currentList = false;
      listLeadIn = false;
      bodyLines.push(normalizeHeading(line));
      bodyLines.push('');
      continue;
    }

    if (isLikelyHeading(line)) {
      currentList = false;
      listLeadIn = false;
      bodyLines.push(`## ${line}`);
      bodyLines.push('');
      continue;
    }

    if (line.endsWith(':')) {
      currentList = false;
      listLeadIn = true;
      bodyLines.push(line);
      bodyLines.push('');
      continue;
    }

    const shouldBeListItem =
      line.endsWith(';') ||
      (listLeadIn && line.length < 160 && !line.includes(':')) ||
      (currentList &&
        line.length < 160 &&
        !line.includes(':') &&
        !isLikelyHeading(line) &&
        !/^[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜŸÑÆŒ]/.test(line));

    if (shouldBeListItem) {
      if (!currentList) {
        currentList = true;
      }
      bodyLines.push(`- ${line.replace(/;$/, '')}`);
      continue;
    }

    currentList = false;
    listLeadIn = false;
    bodyLines.push(line);
    bodyLines.push('');
  }

  return bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function parseEntry(entry) {
  const lines = entry.split('\n');
  const data = {};
  let cursor = 0;

  while (cursor < lines.length) {
    const line = lines[cursor];
    const keyMatch = line.match(/^([A-Z_]+):\s*(.*)$/);

    if (!keyMatch) {
      break;
    }

    const [, key, initialValue] = keyMatch;
    if (!keyOrder.includes(key)) {
      break;
    }

    if (key === 'FEATURED_IMAGE_IDEA') {
      let value = initialValue.trim();
      cursor += 1;

      while (!value && cursor < lines.length) {
        const candidate = lines[cursor].trim();
        cursor += 1;

        if (candidate) {
          value = candidate;
          break;
        }
      }

      data[key] = value;
      break;
    }

    cursor += 1;
    const valueLines = [initialValue];

    while (cursor < lines.length) {
      const candidate = lines[cursor];
      if (/^[A-Z_]+:\s*/.test(candidate) && keyOrder.includes(candidate.split(':')[0])) {
        break;
      }
      valueLines.push(candidate);
      cursor += 1;
    }

    data[key] = valueLines.join('\n').trim();
  }

  const content = lines.slice(cursor).join('\n').trim();
  return { ...data, content };
}

fs.mkdirSync(outputDir, { recursive: true });

parts.forEach((part, index) => {
  const article = parseEntry(part);
  if (!article.FILENAME) {
    return;
  }

  const contentLines = article.content.split('\n').map((line) => line.trim());
  const titleLine = contentLines.find(Boolean) ?? article.SEO_TITLE;

  const markdown = `---
title: ${JSON.stringify(titleLine)}
order: ${index + 1}
slug: ${JSON.stringify(article.SLUG.replace(/^\/blog\//, ''))}
seoTitle: ${JSON.stringify(article.SEO_TITLE)}
metaDescription: ${JSON.stringify(article.META_DESCRIPTION)}
primaryKeyword: ${JSON.stringify(article.PRIMARY_KEYWORD)}
secondaryKeywords: ${JSON.stringify(
    article.SECONDARY_KEYWORDS.split('\n').map((item) => item.trim()).filter(Boolean),
  )}
searchIntent: ${JSON.stringify(article.SEARCH_INTENT)}
targetAudience: ${JSON.stringify(article.TARGET_AUDIENCE)}
articleType: ${JSON.stringify(article.ARTICLE_TYPE)}
internalLinkSuggestions: ${JSON.stringify(
    article.INTERNAL_LINK_SUGGESTIONS.split('\n').map((item) => item.trim()).filter(Boolean),
  )}
featuredImageIdea: ${JSON.stringify(article.FEATURED_IMAGE_IDEA)}
---

${toMarkdownBody(contentLines)}
`;

  fs.writeFileSync(path.join(outputDir, article.FILENAME), markdown, 'utf8');
});

console.log(`Generated ${parts.length} blog article files in ${outputDir}`);

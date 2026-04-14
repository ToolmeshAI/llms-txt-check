import { readFile } from "node:fs/promises";

const SECTION_ORDER = [
  "Summary",
  "Project Links",
  "Docs",
  "Examples",
  "Notes",
  "Contact",
];

export async function checkLlmsTextFile(filePath) {
  let source;

  try {
    source = await readFile(filePath, "utf8");
  } catch (error) {
    throw new Error(`Could not read llms.txt file: ${filePath}`, { cause: error });
  }

  return checkLlmsTextSource(source, { filePath });
}

export function checkLlmsTextSource(source, { filePath = "llms.txt" } = {}) {
  const errors = [];
  const warnings = [];
  const lines = source.replace(/\r\n/g, "\n").split("\n");

  const firstContentIndex = lines.findIndex((line) => line.trim().length > 0);
  if (firstContentIndex === -1 || !lines[firstContentIndex].startsWith("# ")) {
    errors.push("Missing required H1 title at the top of the file.");
  }

  const titleLine = firstContentIndex >= 0 ? lines[firstContentIndex] : "";
  const title = titleLine.startsWith("# ") ? titleLine.slice(2).trim() : null;

  const summary = collectSummary(lines, firstContentIndex + 1);
  if (!summary) {
    errors.push("Summary paragraph is required immediately after the title.");
  }

  const headings = [];
  const duplicates = new Set();

  for (const line of lines) {
    const heading = line.match(/^##\s+(.+)$/);
    if (!heading) {
      continue;
    }

    const name = heading[1].trim();
    if (headings.includes(name)) {
      duplicates.add(name);
    }
    headings.push(name);
  }

  for (const duplicate of duplicates) {
    errors.push(`Duplicate heading: ${duplicate}`);
  }

  const knownHeadingOrder = headings
    .filter((heading) => SECTION_ORDER.includes(heading))
    .map((heading) => SECTION_ORDER.indexOf(heading));

  for (let index = 1; index < knownHeadingOrder.length; index += 1) {
    if (knownHeadingOrder[index] < knownHeadingOrder[index - 1]) {
      warnings.push(
        "Section order looks unusual. Prefer Summary -> Project Links -> Docs -> Examples -> Notes -> Contact.",
      );
      break;
    }
  }

  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }

    const linkMatches = [...trimmed.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
    const bracketCount = (trimmed.match(/\[/g) ?? []).length;
    const validLinkCount = linkMatches.length;

    if (bracketCount > 0 && validLinkCount === 0) {
      errors.push(`Malformed markdown link on line ${lineIndex + 1}.`);
      return;
    }

    if (validLinkCount > 0 && trimmed.includes("[") && trimmed.includes("(") && trimmed.includes(")") === false) {
      errors.push(`Malformed markdown link on line ${lineIndex + 1}.`);
      return;
    }

    for (const [, text, url] of linkMatches) {
      if (!text.trim() || !url.trim()) {
        errors.push(`Malformed markdown link on line ${lineIndex + 1}.`);
      }
    }
  });

  return {
    ok: errors.length === 0,
    filePath,
    title,
    summary,
    errors,
    warnings,
  };
}

function collectSummary(lines, startIndex) {
  const summaryLines = [];

  for (let index = Math.max(0, startIndex); index < lines.length; index += 1) {
    const line = lines[index].trim();

    if (!line) {
      if (summaryLines.length > 0) {
        break;
      }
      continue;
    }

    if (line.startsWith("## ") || line.startsWith("- ") || line.startsWith("* ")) {
      break;
    }

    summaryLines.push(line);
  }

  return summaryLines.join(" ").trim();
}

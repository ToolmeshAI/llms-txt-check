import { checkLlmsTextFile } from "./check.js";

export async function run(argv, { stdout = process.stdout, stderr = process.stderr } = {}) {
  const options = parseArgs(argv);

  try {
    const result = await checkLlmsTextFile(options.filePath);
    const output = options.format === "json" ? JSON.stringify(result, null, 2) : formatText(result);
    const stream = result.ok ? stdout : stderr;
    stream.write(`${output}\n`);
    return result.ok ? 0 : 1;
  } catch (error) {
    const message = options.format === "json"
      ? JSON.stringify({ ok: false, error: error.message }, null, 2)
      : `Validation failed\nerror: ${error.message}`;
    stderr.write(`${message}\n`);
    return 1;
  }
}

export function parseArgs(argv) {
  let filePath = "llms.txt";
  let format = "text";

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--file") {
      filePath = argv[index + 1];
      index += 1;
      continue;
    }
    if (value === "--format") {
      format = argv[index + 1];
      index += 1;
      continue;
    }
  }

  if (!filePath) {
    throw new Error("Missing value for --file.");
  }

  if (!["text", "json"].includes(format)) {
    throw new Error("Unsupported format. Use text or json.");
  }

  return { filePath, format };
}

function formatText(result) {
  const lines = [result.ok ? "llms.txt check passed" : "llms.txt check failed"];

  if (result.title) {
    lines.push(`title: ${result.title}`);
  }
  if (result.summary) {
    lines.push(`summary: ${result.summary}`);
  }
  if (result.errors.length > 0) {
    lines.push("errors:");
    for (const error of result.errors) {
      lines.push(`- ${error}`);
    }
  }
  if (result.warnings.length > 0) {
    lines.push("warnings:");
    for (const warning of result.warnings) {
      lines.push(`- ${warning}`);
    }
  }

  return lines.join("\n");
}

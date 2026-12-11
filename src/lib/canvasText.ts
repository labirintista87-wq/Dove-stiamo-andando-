export interface TextMeasurer {
  measureText(text: string): { width: number };
}

const ELLIPSIS = '…';

export function truncateSingleLineWithEllipsis(
  ctx: TextMeasurer,
  text: string,
  maxWidth: number
): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return '';
  if (ctx.measureText(normalized).width <= maxWidth) {
    return normalized;
  }

  if (ctx.measureText(ELLIPSIS).width > maxWidth) {
    return ELLIPSIS;
  }

  let low = 0;
  let high = normalized.length;
  let best = '';

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = `${normalized.slice(0, mid).trimEnd()}${ELLIPSIS}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return best || ELLIPSIS;
}

export function wrapCanvasLinesWithEllipsis(
  ctx: TextMeasurer,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  if (maxLines <= 0) return [];

  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const words = normalized.split(' ');
  const rawLines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      rawLines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    rawLines.push(currentLine);
  }

  if (rawLines.length <= maxLines) {
    return rawLines.map((line) =>
      ctx.measureText(line).width > maxWidth
        ? truncateSingleLineWithEllipsis(ctx, line, maxWidth)
        : line
    );
  }

  const kept = rawLines.slice(0, maxLines).map((line, index) => {
    if (index < maxLines - 1 && ctx.measureText(line).width > maxWidth) {
      return truncateSingleLineWithEllipsis(ctx, line, maxWidth);
    }
    return line;
  });

  const lastIndex = maxLines - 1;
  let lastLine = kept[lastIndex];

  if (ctx.measureText(`${lastLine}${ELLIPSIS}`).width <= maxWidth) {
    kept[lastIndex] = `${lastLine}${ELLIPSIS}`;
    return kept;
  }

  const lastWords = lastLine.split(' ');
  while (lastWords.length > 1) {
    lastWords.pop();
    const candidate = `${lastWords.join(' ')}${ELLIPSIS}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      kept[lastIndex] = candidate;
      return kept;
    }
  }

  kept[lastIndex] = truncateSingleLineWithEllipsis(ctx, lastLine, maxWidth);
  return kept;
}

export interface ValidatedSavedIdsResult {
  ids: string[];
  needsRepair: boolean;
}

/**
 * Legge e convalida gli ID salvati da localStorage:
 * - ignora valori non JSON o non array
 * - scarta elementi non stringa, duplicati o ID non più presenti in archivio
 */
export function parseValidatedSavedIds(
  raw: string | null,
  validIds: ReadonlySet<string>
): ValidatedSavedIdsResult {
  if (raw === null) {
    return { ids: [], needsRepair: false };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { ids: [], needsRepair: true };
    }

    const seen = new Set<string>();
    const cleanIds: string[] = [];
    let needsRepair = false;

    for (const entry of parsed) {
      if (typeof entry !== 'string' || !validIds.has(entry) || seen.has(entry)) {
        needsRepair = true;
        continue;
      }
      seen.add(entry);
      cleanIds.push(entry);
    }

    return { ids: cleanIds, needsRepair };
  } catch {
    return { ids: [], needsRepair: true };
  }
}

export function loadValidatedSavedIds(
  storageKey: string,
  validIds: ReadonlySet<string>
): string[] {
  try {
    const raw = localStorage.getItem(storageKey);
    const { ids, needsRepair } = parseValidatedSavedIds(raw, validIds);
    if (needsRepair) {
      localStorage.setItem(storageKey, JSON.stringify(ids));
    }
    return ids;
  } catch {
    return [];
  }
}

export function persistSavedIds(
  storageKey: string,
  ids: string[],
  validIds: ReadonlySet<string>
): boolean {
  const cleanIds = Array.from(
    new Set(ids.filter((id) => typeof id === 'string' && validIds.has(id)))
  );
  try {
    localStorage.setItem(storageKey, JSON.stringify(cleanIds));
    return true;
  } catch {
    return false;
  }
}

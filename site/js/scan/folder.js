// Dossier de captures (PC) : on choisit une fois le dossier où Windows range les captures
// (Win + Alt + Impr. écran → Vidéos\Captures) ; ensuite, un clic importe seulement les nouvelles images.
// Chrome et Edge mémorisent le dossier (File System Access API, gardé dans IndexedDB) ; les autres navigateurs
// font choisir le dossier à chaque fois (<input webkitdirectory>). Dans les deux cas, le site garde la date de la
// dernière importation pour ne relire que ce qui est nouveau. Rien n'est envoyé : tout est lu dans le navigateur.
// On ne lit que les images que vous avez prises vous-même, jamais les fichiers du jeu.

const DB = 'stb-folder', OS = 'handles', KEY = 'captures';
const IMG = /\.(png|jpe?g|webp)$/i;
export const MAX_FILES = 60; // au-delà, on garde les plus récentes (un import reste rapide)
let memo = null; // dossier choisi pendant cette visite (si IndexedDB n'est pas disponible)

export const canPickFolder = () => typeof window.showDirectoryPicker === 'function';
export const canInputFolder = () => 'webkitdirectory' in document.createElement('input');

function open() {
  return new Promise((ok, ko) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(OS);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
}
async function idb(mode, fn) {
  const d = await open();
  try {
    return await new Promise((ok, ko) => {
      const tx = d.transaction(OS, mode);
      const req = fn(tx.objectStore(OS));
      tx.oncomplete = () => ok(req ? req.result : undefined);
      tx.onerror = () => ko(tx.error);
      tx.onabort = () => ko(tx.error);
    });
  } finally { d.close(); }
}

/** Dossier mémorisé (ou null). */
export async function savedFolder() {
  if (memo) return memo;
  try { memo = (await idb('readonly', (s) => s.get(KEY))) || null; } catch { memo = null; }
  return memo;
}
async function remember(handle) {
  memo = handle;
  try { await idb('readwrite', (s) => s.put(handle, KEY)); } catch { /* navigation privée : gardé pour cette visite */ }
}

/** Fait choisir le dossier (fenêtre du navigateur). null si l'utilisateur annule. */
export async function pickFolder() {
  try {
    const hd = await window.showDirectoryPicker({ id: 'stb-captures', mode: 'read', startIn: 'videos' });
    await remember(hd);
    return hd;
  } catch (e) {
    if (e && e.name === 'AbortError') return null;
    throw e;
  }
}

/** Autorisation de lecture : le navigateur la redemande au clic s'il l'a oubliée. */
export async function canRead(hd) {
  const o = { mode: 'read' };
  try {
    if ((await hd.queryPermission(o)) === 'granted') return true;
    return (await hd.requestPermission(o)) === 'granted';
  } catch { return false; }
}

/** Images du dossier (sans les sous-dossiers). */
export async function folderImages(hd) {
  const out = [];
  for await (const entry of hd.values()) {
    if (entry.kind !== 'file' || !IMG.test(entry.name)) continue;
    try { out.push(await entry.getFile()); } catch { /* fichier supprimé ou verrouillé entre-temps */ }
  }
  return out;
}

/**
 * Nouvelles captures : images modifiées après `since`, des plus anciennes aux plus récentes (au plus MAX_FILES,
 * les plus récentes). Si certaines portent « Shop Titans » dans leur nom (captures de la Xbox Game Bar),
 * on ne garde que celles-là : les captures d'autres jeux restent de côté.
 * @returns {{files: File[], found: number, newest: number}} newest = date à retenir pour la prochaine fois.
 */
export function newCaptures(files, since = 0) {
  const imgs = [...files].filter((f) => f && IMG.test(f.name || ''));
  let list = imgs.filter((f) => f.lastModified > since);
  const game = list.filter((f) => /shop[\s_-]*titans/i.test(f.name));
  if (game.length) list = game;
  list.sort((a, b) => a.lastModified - b.lastModified);
  const newest = imgs.reduce((m, f) => Math.max(m, f.lastModified || 0), since);
  return { files: list.slice(-MAX_FILES), found: list.length, newest };
}

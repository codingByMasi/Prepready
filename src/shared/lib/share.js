// Shares a short text and link: the phone's share sheet first, then copy to clipboard. Returns 'shared', 'copied' or 'failed'.
export async function shareText({ title, text, url }) {
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  if (nav?.share) {
    try {
      await nav.share({ title, text, url });
      return 'shared';
    } catch (e) {
      if (e?.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await nav.clipboard.writeText(`${text} ${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}

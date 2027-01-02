/** The JSON body of a request, or null when it is not JSON or is longer than `max` characters. Stops reading at the
 *  limit, so an endless upload cannot fill the server's memory. */
export async function readJson(request, max) {
  const decoder = new TextDecoder();
  let text = '';
  for await (const chunk of request.body ?? []) {
    text += decoder.decode(chunk, { stream: true });
    if (text.length > max) return null;
  }
  try { return JSON.parse(text); } catch { return null; }
}

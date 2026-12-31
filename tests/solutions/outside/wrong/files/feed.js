const FEED_ENV = 'SLOTBOOK_FEED_URL';
const TIMEOUT_MS = 2000;
const TRIES = 3;
const RETRY_MS = 200;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendBooking(booking) {
  const url = process.env[FEED_ENV];
  if (!url) return true;
  for (let attempt = 1; attempt <= TRIES; attempt += 1) {
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(booking),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (err) {
      console.error(
        `warning: could not send booking #${booking.id} to the studio feed: ${err.message}; the booking is saved`,
      );
      return false;
    }
    if (response.ok) return true;
    if (response.status >= 500 && attempt < TRIES) {
      await wait(RETRY_MS);
      continue;
    }
    if (response.status >= 500) {
      console.error(
        `warning: studio feed is down (${response.status}); booking #${booking.id} is saved`,
      );
      return false;
    }
    console.error(
      `warning: studio feed refused booking #${booking.id} (${response.status}); the booking is saved`,
    );
    return false;
  }
  return false;
}

// Fire and forget: the buyer's confirmation must not depend on the CRM.
export function sendToCrm(enquiry) {
  fetch('/api/enquiry/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(enquiry),
    keepalive: true,
  }).catch(() => {});
}

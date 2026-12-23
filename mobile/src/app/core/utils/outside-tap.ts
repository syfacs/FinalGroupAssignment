// The ticket modal is an invisible frame that is bigger than the ticket itself.
// Returns true when a tap landed on that frame, so the page can close the ticket.
export function isOutsideTicket(event: Event): boolean {
  const tapped = event.target as HTMLElement;
  return !tapped.closest('.ticket-stub, .ticket-body');
}

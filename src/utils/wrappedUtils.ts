const wrapped2026Expiration = new Date("2027-02-01T00:00:00.000Z");

export const isWrapped2026Visible = (now: Date = new Date()) =>
  now < wrapped2026Expiration;

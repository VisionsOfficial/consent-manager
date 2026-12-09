/**
 * Builds the URL of a page of the PDI frontend opened from an email, with its token.
 * PDI_ENDPOINT is the page the consent iframe lands on (e.g. https://pdi.example.com/auth),
 * whereas these pages live at the root of the frontend: only its origin is kept.
 */
export const buildPdiPageUrl = (
  page: "validate-guardianship" | "claim-account",
  token: string
) => {
  const { origin } = new URL(process.env.PDI_ENDPOINT);
  return `${origin}/${page}?token=${encodeURIComponent(token)}`;
};

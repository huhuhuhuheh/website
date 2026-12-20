export async function onRequestGet({ request }) {
  const country = request.headers.get("cf-ipcountry") || "XX";

  let signal = "no-signal";
  if (country === "T1") signal = "anonymized-network";
  else if (country === "XX") signal = "unknown";

  return Response.json(
    { signal },
    {
      headers: {
        "cache-control": "no-store",
        "x-content-type-options": "nosniff"
      }
    }
  );
}
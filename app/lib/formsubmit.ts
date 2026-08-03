const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/info@parionyx.com";

export interface FormSubmitPayload {
  [key: string]: string;
}

export interface FormSubmitResponse {
  success: string;
  message: string;
}

/**
 * Submits form data to FormSubmit AJAX endpoint.
 * Uses fetch() — no page redirect, no browser navigation.
 * Throws an Error on network failure or non-2xx HTTP response.
 */
export async function submitToFormSubmit(
  payload: FormSubmitPayload,
  targetEmail: string = "info@parionyx.com"
): Promise<FormSubmitResponse> {
  const endpoint = `https://formsubmit.co/ajax/${targetEmail}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`FormSubmit error: HTTP ${response.status}`);
  }

  const data = (await response.json()) as FormSubmitResponse;

  if (data.success !== "true") {
    throw new Error("FormSubmit rejected the submission.");
  }

  return data;
}

import { visitorToken } from './wixCms';

export type FormName = 'contact' | 'careers';

/**
 * Sends the enquiry and application forms to Wix Forms as an anonymous site visitor.
 * Submissions appear in the Wix dashboard under "Forms & Submissions".
 * Docs: https://dev.wix.com/docs/api-reference/crm/forms/form-submissions/create-submission
 *
 * Each Wix field key is the input's `name` with `_` instead of `-` (c-email → c_email).
 * The form IDs belong to the live site (Smart Hakwon). They work once WIX_CLIENT_ID is the live site's too.
 * The site's plan allows 4 forms, 10 fields each (submit button included) and no file upload.
 */
const FORM_IDS: Record<FormName, string> = {
  contact: 'd99a4d4a-e059-4251-bad5-0ae0e8115c91',
  careers: '53844138-afc8-4974-9961-4f17fa064b57',
};

/** Checkbox groups are sent as lists, and this field as a number. Everything else is text. */
const LIST_FIELDS = ['a-levels'];
const NUMBER_FIELD = 'a-years';

const SUBMISSIONS = 'https://www.wixapis.com/form-submission-service/v4/submissions';

async function post<T>(url: string, body: unknown): Promise<T> {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: await visitorToken() },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Wix Forms request failed (${r.status})`);
  return r.json();
}

/** Resolves once Wix has stored the submission; throws when it has not. */
export async function submitForm(form: FormName, data: FormData): Promise<void> {
  const formId = FORM_IDS[form];
  const submissions: Record<string, unknown> = {};
  for (const name of new Set(data.keys())) {
    const value = data.get(name);
    const key = name.replace(/-/g, '_');
    if (LIST_FIELDS.includes(name)) {
      submissions[key] = data.getAll(name);
    } else if (typeof value === 'string' && value.trim()) {
      submissions[key] = name === NUMBER_FIELD ? Number(value) : value.trim();
    }
  }
  await post(SUBMISSIONS, { submission: { formId, submissions } });
}

/** True when something the browser cannot check by itself is missing. */
export function isIncomplete(form: FormName, data: FormData): boolean {
  if (form === 'contact') return !data.get('c-email') && !data.get('c-phone');
  return LIST_FIELDS.some((name) => !data.has(name));
}

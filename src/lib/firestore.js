/**
 * Browser-side Firestore client for newsletter subscriptions.
 *
 * The site is a static export, so we use the Firestore REST API instead of the
 * Firebase SDK. The web API key is public by design; Firestore rules are the
 * security boundary (see opensemi-next/firestore.rules).
 */

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'newsletter-458711';
const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isSubscriptionConfigured() {
  return Boolean(PROJECT_ID && API_KEY);
}

function stringField(value) {
  return { stringValue: value };
}

function timestampField(date = new Date()) {
  return { timestampValue: date.toISOString() };
}

/**
 * Create or reuse a subscriber document.
 *
 * @param {Object} input
 * @param {string} input.email
 * @param {string} [input.firstName]
 * @param {string[]} [input.topics]
 * @param {string} [input.stylePreference]
 * @returns {Promise<{ok: boolean, code: string, message: string}>}
 */
export async function subscribeToNewsletter({
  email,
  firstName = '',
  topics = [],
  stylePreference = '',
}) {
  const normalizedEmail = (email || '').trim().toLowerCase();

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return { ok: false, code: 'invalid-email', message: 'Please enter a valid email address.' };
  }

  if (!isSubscriptionConfigured()) {
    return {
      ok: false,
      code: 'not-configured',
      message: 'Subscriptions are not configured yet. Please try again later.',
    };
  }

  const documentId = encodeURIComponent(normalizedEmail);
  const url =
    `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}` +
    `/databases/(default)/documents/subscribers` +
    `?key=${encodeURIComponent(API_KEY)}&documentId=${documentId}`;

  const body = {
    fields: {
      email: stringField(normalizedEmail),
      first_name: stringField(firstName.trim()),
      topics: {
        arrayValue: {
          values: (topics || []).map((topic) => stringField(String(topic))),
        },
      },
      style_preference: stringField(stylePreference || 'minimal'),
      status: stringField('active'),
      source: stringField('website'),
      signup_date: timestampField(),
    },
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return { ok: true, code: 'subscribed', message: "You're subscribed. Welcome aboard!" };
    }

    if (response.status === 409) {
      return { ok: true, code: 'already-subscribed', message: "You're already on the list." };
    }

    let message = 'Subscription failed. Please try again.';
    try {
      const data = await response.json();
      if (data?.error?.message) {
        message = data.error.message;
      }
    } catch (error) {
      // Keep the generic message.
    }
    return { ok: false, code: 'request-failed', message };
  } catch (error) {
    return {
      ok: false,
      code: 'network-error',
      message: 'Could not reach the subscription service. Please try again.',
    };
  }
}

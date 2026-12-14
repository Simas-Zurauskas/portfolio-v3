# Contact form

`ContactSection.tsx` shows the email address, a copy button and the current time in Klaipėda. The form accepts a name, an email address and a message. It checks nonempty fields when the visitor leaves them. On submission it checks all three fields and brings the first error into view above the phone keyboard. Failed requests keep the draft. A successful response clears it.

## Delivery

1. The client calls `executeRecaptcha('contact_form')` and posts JSON containing `name`, `email`, `message` and `recaptchaToken` to `/api/contact`.
2. The route checks types, required values, lengths and email format. Limits are 200 characters for a name, 320 for an address, 5,000 for a message and 10,000 for a token.
3. The server verifies the token with Google. It requires the same action and a score of at least 0.5.
4. The route strips line breaks from the name and escapes the HTML fields. Mailjet sends plain text and HTML to the portfolio inbox, with the visitor’s address as the reply address.

The client reads `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`. Only the server reads `RECAPTCHA_SECRET_KEY`, `MAILJET_API_KEY` and `MAILJET_SECRET_KEY`. The form links to Google’s privacy policy and terms.

For browser tests, intercept the verification script and the contact request. Check validation, failure, retry and success without sending email. See [configuration](configuration.md) for environment settings.

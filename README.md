# Security Camera
I'm too poor to buy a proper security camera...
But I know how to program and have WAY too many ESP32 modules lying around

## Sign In

Files: `frontend/index.html` (form), `assets/script/index.js` (request).

### Flow

1. The user presses **Sign in**. The browser checks that both fields are filled in.
2. The script stops the normal form submission, clears any old error and disables the button.
3. It sends the request with `fetch` and waits for a JSON reply.
4. On success it opens the next page. Otherwise it shows an error and re-enables the button.

### Request

- Method: `POST`
- URL: `../backend/login.php` (`LOGIN_URL` in the script)
- Header: `Content-Type: application/json`
- Cookies: same-origin only, so a PHP session cookie works
- Body:

```json
{"username": "admin", "password": "example"}
```

Spaces around the username are trimmed. The password is sent as typed.

In PHP, read the body like this (`$_POST` is empty for JSON):

```php
$data = json_decode(file_get_contents('php://input'), true);
```

### Expected response

```json
{"success": true, "redirect": "dashboard.php"}
{"success": false, "message": "Wrong username or password."}
```

| Reply | What the page does |
|---|---|
| 2xx status and `success: true` | Opens `redirect`, or `dashboard.php` if it is missing |
| Any other JSON reply | Shows `message`, or "Wrong username or password." |
| Not JSON, or no connection | Shows "Could not reach the server..." |

`redirect` is relative to `frontend/index.html`.

### Without JavaScript

The form posts directly to `../backend/login.php` as ordinary form data, so the values are in `$_POST`. The back-end must handle this case separately if you want to support it.

### Security notes

- The password is only encrypted in transit if the page is served over HTTPS.
- The request has no CSRF token.
- The back-end must do all credential and session checks.

The back-end is not written yet; this describes what the front-end expects from it.
# Issue form: what the n8n webhook receives

The form at `/take-part/raise-an-issue/` sends each issue to an n8n webhook. n8n writes it to a restricted Google Sheet. Nothing is stored in the website or this repository. The n8n workflow itself is not built yet.

## The request

`POST`, with the body as `application/x-www-form-urlencoded`.

| Field | Label on the form | Required | Value |
|---|---|---|---|
| `issue` | What is the issue? | Yes | Free text, may have several lines |
| `district` | District | Yes | Free text |
| `theme` | Which theme is it closest to? | Always sent | `Not sure`, or one of the seven theme names |
| `name` | Your name (optional) | No | Free text, or empty. **Personal data** |
| `phone` | Phone number for SMS updates (optional) | No | Free text, or empty. **Personal data** |
| `consent` | I agree that the Forum may publish my issue without my name or phone number. | Yes | `yes` |
| `priority` | Not shown as a field | No | The priority the visitor came from, such as `1-5-1`, or empty |

The browser checks the required fields, but anyone can post to the address directly. Check them again in n8n.

## The response

The form sends in two ways, and the workflow must answer both.

| Visitor has | What the page does | What n8n must do |
|---|---|---|
| JavaScript | Sends with `fetch` and shows "What happens next" in place | Return a 2xx status within 30 seconds, only after the issue is saved. Any other answer shows "Your issue was not sent" and keeps the text in the form |
| No JavaScript | Posts and leaves the page | Redirect (303) to `/take-part/raise-an-issue/sent/` on the site |

To tell the two apart, read the `Sec-Fetch-Mode` header: `navigate` means the page posted without JavaScript.

Allow the site's address as an origin in the webhook's CORS setting, or the browser will report a failure:

- now: `https://mucunguzi256.github.io`
- later: `https://upfya.org`

## Rules for the workflow

- Write to a sheet that only named Secretariat staff can open.
- Never send `name` or `phone` to the website, the register or this repository.
- Don't keep submissions in n8n's execution history for longer than needed; it would be a second copy of the personal data.
- The webhook address is public, because it is in the page. Limit how often it can be called, and drop obvious spam.
- If n8n starts a rebuild of the site, keep its GitHub token in n8n's credentials.

## Turn it on

Set the repository variable `PUBLIC_ISSUE_FORM_ENDPOINT` to the webhook's production address, which must start with `https://`, then run the deploy workflow. Until then the form shows a notice and its button is disabled.

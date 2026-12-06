# Data protection (DPDP Act)

Not legal advice — Sunrise Dental should confirm these points with its legal adviser. Sunrise Dental is the **data fiduciary**; the app and its suppliers process data on its behalf.

## Personal data collected
| Data | Why | Where |
|---|---|---|
| Patient name | Identify the appointment at the clinic | RDS |
| Patient phone number | WhatsApp confirmation and reminder; identify returning patients | RDS, sent to MSG91 |
| Appointment (clinic, date, time) | The booking itself | RDS |
| Staff login details | Staff sign-in | RDS |

TODO: check against the schema and add anything else collected (email, age, reason for visit). Reason for visit would be health-related data — keep it out unless it's really needed (medical records are a non-goal).

## Where it's stored and who processes it
- **AWS**, region `ap-south-1` (Mumbai) — app, database, backups, logs. In Sunrise Dental's own account.
- **MSG91** — receives phone numbers and message content to send WhatsApp messages (and passes them to WhatsApp/Meta). TODO: confirm MSG91's data processing terms are in place with Sunrise.
- Adding any new service that receives patient data (analytics, error tracking, AI APIs) needs Sunrise's approval first and an update here.

## Consent and notice
TODO: confirm the booking form shows a privacy notice and gets consent for WhatsApp messages, and link the privacy notice text.

## Retention and deletion
TODO: agree with Dr. Rao how long appointments and patient contact details are kept, and how they're deleted (e.g. anonymise after N months). Until decided, nothing is deleted automatically.
- RDS automated backups keep data for their retention period after deletion. TODO: retention days.

## Patient requests (access, correction, deletion)
Requests go to TODO: Sunrise contact. Arjun handles them with a documented SQL/script — TODO: add one when the first request comes in. Never share another patient's data in the reply.

## Access control
Production access (AWS console, database) only for named Sunrise staff. TODO: list roles. The original developer's access ends on the date in `docs/HANDOVER.md`.

## Breach
See `docs/runbooks/incident-response.md` → "Patient data exposed". Sunrise Dental notifies the Data Protection Board and affected patients.

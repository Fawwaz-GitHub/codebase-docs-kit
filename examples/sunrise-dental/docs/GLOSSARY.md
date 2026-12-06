# Glossary

One name per concept, in code, database and UI. TODO: check each "code name" against the Drizzle schema and fix this table to match.

| Term | Meaning | Code name | Avoid |
|---|---|---|---|
| Clinic | One of Sunrise Dental's 4 Bengaluru locations | `clinic` | branch, location, centre |
| Patient | Person booking an appointment (identified by phone number) | `patient` | customer, user |
| Staff | Clinic employee who signs in to manage bookings | `staff` | admin, user |
| Slot | A bookable time window at a clinic | `slot` | timeslot, availability |
| Appointment | A patient's booking of a slot | `appointment` | reservation, booking (in code) |
| Confirmation | WhatsApp message sent right after booking | `confirmation` | receipt |
| Reminder | WhatsApp message sent before the appointment by the worker | `reminder` | notification |
| Double-booking | Two appointments in the same slot — must never happen | — | overbooking |

TODO: list appointment statuses (e.g. `booked`, `cancelled`, `completed`, `no_show`) as they appear in the schema.

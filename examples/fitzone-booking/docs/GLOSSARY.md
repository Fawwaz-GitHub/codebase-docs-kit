# Glossary
Use these exact terms in code, database, API, and UI copy. If the client uses a different word, add it to "Don't say" and keep the code name.

| Term | Code name | Meaning | Don't say |
|---|---|---|---|
| Branch | `Branch` / `branch` | One of FitZone's 3 gym locations in Pune | location, centre, outlet, gym (for a single site) |
| Member | `Member` (user with role `member`) | A FitZone customer who books classes | customer, client, user (in UI) |
| Trainer | `Trainer` (role `trainer`) | Staff member who leads class sessions | instructor, coach |
| Owner | role `owner` | FitZone owner; sees all branches and reports | admin (in UI), super user |
| Class type | `ClassType` | A kind of class: Yoga, HIIT, Zumba… Has a name and default duration/capacity | category, activity, program |
| Class session | `ClassSession` | One scheduled occurrence of a class type at a branch, with a trainer, start time, duration and capacity. UI may just say "class" | slot, appointment, lesson, event |
| Timetable | `timetable` | The list of class sessions for a branch over a date range | schedule (in UI), calendar |
| Booking | `Booking` | A member's spot in one class session | reservation, appointment, registration, enrollment |
| Capacity | `capacity` | Max active bookings allowed for a class session | limit, max, seats |
| Spots left | `spotsLeft` (derived) | `capacity` − active bookings | seats left, availability |
| Roster | `roster` (derived) | The list of bookings for one class session, as seen by the trainer | attendee list, participants |
| Attendance | `attended` / `no_show` booking status | Whether a booked member actually came | check-in (unless front-desk check-in is added) |
| Monthly attendance report | `monthlyReport` | Owner's per-month totals by branch, class type and trainer | analytics, dashboard |

## Statuses
**Booking:** `booked` → `attended` | `no_show` · `booked` → `cancelled` (by member before cut-off, or because the class session was cancelled)
"Active bookings" = status `booked` or `attended` (these count toward capacity).

**Class session:** `scheduled` → `completed` | `cancelled`

TODO: add `waitlisted` only if the client wants a waitlist (open question in PROJECT.md).

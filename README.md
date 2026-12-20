# CS465-fullstack
CS-465 Full Stack Development with MEAN

The customer site runs on port 3000 with `npm start`. The Angular admin runs
on port 4200 with `npm start` from `app_admin`. Both use the same local MongoDB.

To enable staff access, put the email of an existing account in
`TRAVLR_STAFF_EMAILS` in the server's local `.env`, then restart Express and
sign in to Angular. Separate multiple staff addresses with commas. If you
need a new staff account for this demo, create it on the customer site before
adding it to the staff list.

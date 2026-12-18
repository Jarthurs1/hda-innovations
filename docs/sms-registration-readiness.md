# Simple Salon SMS registration readiness

Internal notes for AWS End User Messaging toll-free registration. This file is not part of the public website. Do not copy it into `corporate/public`, `simplesalon/public`, or the Amplify `dist` artifact.

Reviewed against the official AWS pages on December 18, 2026:

- [US toll-free number registration form](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-tfn-register.html)
- [United States toll-free number registration process](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-tfn.html)
- [Opt-in requirements checklist](https://docs.aws.amazon.com/sms-voice/latest/userguide/registration-help-quickstart.html)

The public website alone does not satisfy registration. No toll-free registration has been submitted as part of this website cleanup. SMS is not operational. Carrier approval has not been obtained. No paying customers are enrolled.

## Public pages prepared for review

These URLs are intended to stay publicly reachable without authentication:

- Program: https://hdainnovations.com/simplesalon/sms
- Consent demonstration: https://hdainnovations.com/simplesalon/sms-consent
- SMS Privacy Policy: https://hdainnovations.com/simplesalon/sms-privacy
- SMS Terms & Conditions: https://hdainnovations.com/simplesalon/sms-terms

Company website for the registration form: https://hdainnovations.com

General website Privacy and Terms, linked from the Simple Salon footer:

- https://hdainnovations.com/privacy
- https://hdainnovations.com/terms

The SMS Privacy Policy and SMS Terms & Conditions are the messaging documents. They are the URLs that should be entered for a messaging registration, because they describe mobile numbers, consent, STOP, HELP, and the appointment-message use case.

## What the revised website covers

- Public product site identifying Simple Salon and HDA Innovations.
- Appointment-reminder use case, limited to reminders, confirmations, and rescheduling notices. No promotional messages.
- Six sample messages, each longer than 20 characters, using the Simple Salon brand and STOP or HELP language.
- A consent demonstration with an unchecked optional checkbox, frequency and rate disclosures, privacy and terms links, and STOP/HELP language.
- Public SMS privacy and terms URLs, both under 500 characters.
- An explicit statement that mobile opt-in information and SMS consent will not be sold, rented, or shared with third parties or affiliates for their own marketing or promotional purposes.
- Support contact `john@hdainnovations.com` on the program, privacy, and terms pages, and in the HELP sample.

## Requirements still outstanding

Do not invent values for these items.

### Business identity

- A registered legal name that exactly matches the business registration number. The site configuration still treats the legal entity as pending (`legalEntityPending`).
- Company identification number, identification-number type, and issuing country, unless the registration is a sole proprietorship. No EIN or other registration number is recorded here.
- Business type.
- A corporate headquarters street address, city, state, postal code, and country for the registration form. Do not publish a residential address on the website unless that publication has been explicitly approved.
- A support telephone number in the format AWS requires for the registration contact (`+` and digits only). The public site currently offers email support only.
- Confirmation that the company website URL and the registered brand name match the identity submitted to carriers.

### Messaging resources

- An AWS account decision, a requested toll-free number, and an origination identity. This website does not provision those resources.
- Monthly SMS volume. The public pages say message frequency varies. A volume band is still required on the form.
- Use-case category. The program covers appointment reminders, confirmations, and rescheduling notices. Confirm whether the form should use Appointment reminders, Booking confirmations, or a details statement that covers all three.
- Use-case details describing a platform that would send appointment messages on behalf of independent stylists, with Simple Salon and the participating salon identified in the message.
- The list of companies that would transmit messages, described as delivery processors rather than marketing recipients.

### Consent and application behavior

The public consent page is a read-only demonstration. It does not collect a phone number, store consent, or create a subscription.

The current application consent process is different from that demonstration:

- Consent is recorded by the stylist on the client form after the customer agrees, not by the client checking a box on a public page.
- The application checkbox says: “I confirm this customer has explicitly agreed to receive appointment reminders by text message.”
- The application disclosure says the customer authorizes appointment reminder texts from Simple Salon, generally up to one per appointment, and does not use the Northside Studio wording shown on the website demonstration.
- The application links SMS policies to an older Amplify hostname (`https://main.d2oxpzhi8msliv.amplifyapp.com/sms-privacy` and `/sms-terms`) rather than the public hdainnovations.com URLs.
- A prior STOP cannot be cleared by the stylist checkbox. The customer must text START to resubscribe.
- Booking an appointment is not treated as consent.

Before registration, decide which consent method will be submitted: verbal consent recorded by the stylist, a digital form, or both. Capture a screenshot of the actual consent step that will be used. The website demonstration is not that production step. If the submitted workflow is verbal, the registration also needs the verbal script and a mockup of that workflow.

Also still required:

- Store consent with the language shown, the time, the source, and the phone number, once messaging is offered.
- Align the public consent language, the application disclosure, and the registration description so they describe the same sender and the same message types.
- Confirm that consent remains optional and is not required to book or receive services.

### Sample messages and keyword handling

The website examples use fictional names. Application message builders must keep salon and stylist names configurable. Do not hardcode Northside Studio or Jordan into application messaging logic.

Current application copy does not match the website examples:

- Reminder: `{salon}: Hi {name}, your appointment is tomorrow at {time}. Reply YES to confirm, STOP to opt out, or HELP for help.`
- Confirmation acknowledgment: `Thanks! Your appointment with {salon} is confirmed. Reply STOP to opt out.`
- STOP acknowledgment: `{brand}: You are unsubscribed from appointment texts. No further messages will be sent. Reply HELP for assistance.`
- HELP acknowledgment: `{brand}: Appointment reminder assistance: {support}. Reply STOP to opt out.`
- START acknowledgment exists in the application and is not shown on the public example list.

The website STOP example unsubscribes the recipient from appointment text messages from this messaging program. The application STOP acknowledgment uses the configured registered brand, defaulting to Simple Salon, and refers to appointment texts. Confirm the intended opt-out scope, then make the live STOP reply, the public example, and the registration sample say the same thing.

Still required before messages can be sent:

- Implement and verify STOP, HELP, and any START handling on the live messaging path. `SMS_REMINDERS_APPROVED` is false, and the demo does not send SMS.
- STOP must halt further messages to that number. One confirmation may be sent. No further messages unless the client opts in again.
- HELP must return support contact information.
- An opt-in confirmation message must be sent after consent and must include the brand name, frequency, message and data rates, STOP, and HELP. The website shows that confirmation as an example only.
- Final templates must stay inside the appointment-message scope.
- Sample messages submitted to AWS should match the messages the application will actually send, including how variable fields are marked.

### Privacy, terms, and support

- Keep the SMS Privacy Policy and SMS Terms & Conditions publicly reachable at the URLs submitted in the registration.
- Do not state a retention period, security certification, or implemented control that does not exist. The public policy says a fixed retention period has not been set.
- Confirm the monitored HELP contact. Email is published. No support phone number is assigned.
- Confirm how quickly a STOP reply will stop further messages, once messaging exists.

### Registration decision

Do not submit a toll-free registration until the legal identity, address, identification number, support phone, consent workflow, live message templates, and STOP/HELP handling are confirmed. The website update is preparation only.

Preserved checks from the previous public registration list:

- Registered legal name, formation status, and a business address suitable for the carrier application.
- AWS account, toll-free number, and origination identity.
- Consent collected in the application, with language, time, and source stored.
- Final message templates, including the stylist or salon name.
- A monitored HELP contact.
- The program remains limited to appointment-related messages. Marketing texts would need a separate consent design.
- Review of the privacy policy and terms against the legal entity name that will be registered.
- Public availability of the SMS pages on the production hostname.
- Expected message volume, while the public line continues to say that message frequency varies.
- Delivery processors described as processors, not marketing recipients.
- STOP recording and the time until further messages stop.
- The program model: a platform sending on behalf of independent stylists, with both Simple Salon and the stylist or salon identified.

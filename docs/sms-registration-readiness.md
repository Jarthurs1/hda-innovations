# Simple Salon SMS registration readiness

Internal notes for AWS End User Messaging toll-free registration. This file is not part of the public website. Do not copy it into `corporate/public`, `simplesalon/public`, or the Amplify `dist` artifact.

Reviewed against the official AWS pages on December 18, 2026:

- [US toll-free number registration form](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-tfn-register.html)
- [United States toll-free number registration process](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-tfn.html)
- [Toll-free number registration rejection reasons](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-tfn-rejection-reason.html)
- [Required opt-out keywords](https://docs.aws.amazon.com/sms-voice/latest/userguide/keywords-required.html)
- [Review criteria, including toll-free STOP behavior](https://docs.aws.amazon.com/sms-voice/latest/userguide/registration-help-review-criteria.html)
- [Opt-in requirements checklist](https://docs.aws.amazon.com/sms-voice/latest/userguide/registration-help-quickstart.html)
- [How to register for a US toll-free number](https://aws.amazon.com/blogs/messaging-and-targeting/how-to-register-for-a-us-toll-free-number-with-aws-end-user-messaging/)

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
- An explicit statement that mobile telephone numbers, SMS opt-in information, and consent records will not be sold, rented, or shared for marketing or promotional purposes.
- A consent-demonstration screenshot for registration upload: `docs/sms-consent-demonstration.png`. It is not published with the website.
- Support contact `john@hdainnovations.com` on the program, privacy, and terms pages, and in the HELP sample.

## Requirements still outstanding

Do not invent values for these items.

### Business identity

- The registered legal name is HDA Innovations LLC, a Georgia limited liability company. `legalEntityPending` is false. The public brand remains HDA Innovations, and the product name remains Simple Salon. The company name entered on a toll-free registration must match this legal name exactly.
- Company identification number, identification-number type, and issuing country. The EIN is not recorded in this repository and must not be published on the website.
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

Intended consent workflow:

1. The client personally agrees to appointment text messages.
2. The agreement is optional, starts unchecked, and is separate from booking a service.
3. The record stores that the client agreed, when the agreement was recorded, and the disclosure that was shown.
4. A mobile telephone number saved on a client record is not consent. A stylist entering that number does not opt the client in.

The current application does not yet present that agreement to the client:

- The client form has a phone field and a separate unchecked checkbox. `clientAllowsSmsReminders` requires `optedIn` to be true. A phone number alone does not allow a reminder.
- The application checkbox is a stylist attestation: “I confirm this customer has explicitly agreed to receive appointment reminders by text message.” The form says to check it only after the customer agrees. That attestation is not the client’s own action, and it is not created by entering a phone number.
- The application also has a verbal script the stylist can read. Consent recorded from that form is stored as verbal consent from the stylist client form.
- The application disclosure names Simple Salon and says generally one reminder per appointment. It does not use the Northside Studio wording on the public demonstration.
- The application links SMS policies to an older Amplify hostname (`https://main.d2oxpzhi8msliv.amplifyapp.com/sms-privacy` and `/sms-terms`) rather than the public hdainnovations.com URLs.
- A prior STOP cannot be cleared by the stylist checkbox. The customer must text START or UNSTOP.
- Booking an appointment is not treated as consent.

The public demonstration shows the client-facing agreement to use as registration evidence. Do not describe the stylist’s phone-number field as the opt-in. Before submission, the live application must record the client’s own agreement, or the registration must submit the verbal script and a mockup of that script. Do not submit the stylist attestation as if the client checked the box.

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

Toll-free STOP confirmations are managed by the carrier. AWS states that the only supported toll-free opt-out keyword is STOP, that the carrier sends the confirmation, and that the sender cannot change that message. A recipient resumes messages by texting UNSTOP or START to the same number. The public STOP example describes that carrier message. It is not an application-controlled template.

The application still builds a custom STOP acknowledgment: `{brand}: You are unsubscribed from appointment texts. No further messages will be sent. Reply HELP for assistance.` Do not send that text as the toll-free STOP confirmation. The application may record the opt-out for its own records, but it does not control the carrier confirmation.

Still required before messages can be sent:

- Implement and verify HELP handling on the live messaging path. `SMS_REMINDERS_APPROVED` is false, and the demo does not send SMS.
- Record a STOP so the application does not attempt further appointment messages. The carrier block is separate and cannot be overridden by the application. The client resumes carrier delivery by texting UNSTOP or START.
- HELP must return support contact information. HELP is not the carrier-managed STOP confirmation.
- An opt-in confirmation message must be sent after consent and must include the brand name, frequency, message and data rates, STOP, and HELP. The website shows that confirmation as an example only.
- Final templates must stay inside the appointment-message scope.
- Sample messages submitted to AWS should match the messages the application will actually send, including how variable fields are marked.

### Privacy, terms, and support

- Keep the SMS Privacy Policy and SMS Terms & Conditions publicly reachable at the URLs submitted in the registration.
- Do not state a numbered retention period, a security certification, or a control that does not exist. The public policy says records are kept only as long as needed to send appointment messages and to honor an opt-out.
- Confirm the monitored HELP contact. Email is published. No support phone number is assigned.
- Confirm how quickly a STOP reply will stop further messages, once messaging exists.

### Single-business toll-free restriction

AWS toll-free rejection reasons that apply to this proof of concept:

- Invalid Multi Numbers: one toll-free number can be associated with only one business. A registration that covers multiple companies must be split into one number per company, or it must explain the connection between those businesses.
- Invalid Business Connection: the contact information and the company or application must have a clear connection. AWS states that SMS messages cannot be sent on behalf of a third party without that connection.

This proof of concept is a single product, Simple Salon, from one registered business, HDA Innovations LLC. It is not a live multi-salon sending platform, and no independent stylists are enrolled. Register one toll-free number for that one business and one appointment-message use case. Do not register the same number as a shared number for Northside Studio and other salons. Northside Studio and Jordan Lee are fictional sample names on the website only.

A later product that sends for many independent stylists would be a different registration model. Each additional business would need its own toll-free number, or the registration would need a documented connection that carriers accept. That model is outside this single-user proof of concept.

The AWS page on ISV and multi-brand registration applies to RCS agents, not to this toll-free registration. It is recorded here only as a related restriction: one registration represents one brand, and an ISV contact is not accepted in place of the brand being registered. Do not submit this proof of concept as an ISV campaign for multiple salons.

### Registration decision

Do not submit a toll-free registration until the EIN, business address, support phone, consent workflow, live message templates, and STOP/HELP handling are confirmed. The legal name is HDA Innovations LLC. The website update is preparation only.

Preserved checks from the previous public registration list:

- Registered legal name is HDA Innovations LLC. A business address suitable for the carrier application is still required and is not published here.
- AWS account, toll-free number, and origination identity.
- Consent collected in the application, with language, time, and source stored.
- Final message templates, including the stylist or salon name.
- A monitored HELP contact.
- The program remains limited to appointment-related messages. Marketing texts would need a separate consent design.
- The public privacy policy and terms name HDA Innovations LLC. Confirm that name against the registration record before submission.
- Public availability of the SMS pages on the production hostname.
- Expected message volume, while the public line continues to say that message frequency varies.
- Delivery processors described as processors, not marketing recipients.
- STOP recording and the time until further messages stop.
- The program model: a platform sending on behalf of independent stylists, with both Simple Salon and the stylist or salon identified.

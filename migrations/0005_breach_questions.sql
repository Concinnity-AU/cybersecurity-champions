-- Breach-era questions (December 2026), after the Australia Post data breach
-- and the Woolworths cyber attack. Adds four challenges, rewrites the
-- explanation of real_auspost_sms_01 to match the "open the app, don't tap the
-- link" advice, and updates last year's password pattern.
--
-- The four new items mention this month's news. Review them by mid-2027:
-- reword to "a recent data breach" or retire them (set is_active = 0).
--
-- Apostrophes inside literals are doubled per SQL convention.

------------------------------------------------------------------------------
-- 16. Spot it — personalised fake parcel SMS (uses breach-style details)
------------------------------------------------------------------------------
INSERT INTO challenges (key, type, category, difficulty, correct_answer, metadata, source_note) VALUES (
  'personalised_parcel_sms_01',
  'spot_it',
  'delivery impersonation / breach follow-up',
  3,
  'scam',
  '{"presentation":"sms","sender":"AusPost","senderNote":"Sender not in your contacts","verified":false,"time":"8:47 AM","bubbles":[{"text":"AusPost: Hi Sam, your parcel to 14 Herries St could not be delivered due to an incomplete address.\n\nTo rebook delivery, pay the $1.95 redelivery fee within 24 hours:\nhttps://auspost-redeliver.info/rebook"}]}',
  'Australia Post data breach, Dec 2026 (names, addresses, emails and phones exposed); parcel redelivery scam pattern reported to Scamwatch. Review by mid-2027.'
);
INSERT INTO challenge_translations (challenge_id, language_code, prompt, options, explanation) VALUES (
  last_insert_rowid(),
  'en',
  'Your name is Sam and you live on Herries St. You''re expecting a parcel. What is this?',
  '[{"id":"scam","label":"Scam"},{"id":"legit","label":"Legit"}]',
  'It knows your name and street, but that proves nothing: those are exactly the details exposed in the Australia Post data breach. The giveaways are the small fee, the 24-hour deadline and a link that isn''t auspost.com.au. Australia Post says it won''t ask for your bank details. To check a parcel, open the official AusPost app yourself.'
);

------------------------------------------------------------------------------
-- 17. Spot it — fake refund email riding on the Woolworths outage
------------------------------------------------------------------------------
INSERT INTO challenges (key, type, category, difficulty, correct_answer, metadata, source_note) VALUES (
  'fake_order_refund_email_01',
  'spot_it',
  'retail impersonation / breach follow-up',
  2,
  'scam',
  '{"presentation":"email","fromName":"Woolworths Online","fromAddr":"refunds@woolworths-orders-help.com","avatarLetter":"W","avatarColor":"#178841","subject":"Your refund for order #48213097 is ready","body":["Hi there,","We''re sorry your recent online order was cancelled during our system outage.","To receive your refund of $186.40, please confirm your card details on our secure refund page within 48 hours. Unclaimed refunds will be cancelled."],"cta":{"label":"CLAIM MY REFUND","url":"woolworths-orders-help.com/refund"},"sign":["Kind regards,","Woolworths Customer Care"]}',
  'Woolworths online shutdown after a cyber attack, Dec 2026 (online orders refunded); refund phishing pattern. Review by mid-2027.'
);
INSERT INTO challenge_translations (challenge_id, language_code, prompt, options, explanation) VALUES (
  last_insert_rowid(),
  'en',
  'Your online grocery order was cancelled this week. Then this email arrives. What is it?',
  '[{"id":"scam","label":"Scam"},{"id":"legit","label":"Legit"}]',
  'Woolworths really did cancel online orders after its cyber attack, and scammers copy real news to look believable. Refunds go back to the card you paid with, so you never need to enter card details to get one. The sender isn''t woolworths.com.au, and the deadline is there to rush you. If you''re owed a refund, check your account in the official app.'
);

------------------------------------------------------------------------------
-- 18. Scenario — fake "you were in the breach" protection offer
------------------------------------------------------------------------------
INSERT INTO challenges (key, type, category, difficulty, correct_answer, metadata, source_note) VALUES (
  'breach_protection_offer_01',
  'scenario',
  'fake breach notification / credential phishing',
  2,
  'c',
  '{"visual_hint":null}',
  'Fake breach-notification emails follow every large breach (Scamwatch, IDCARE guidance). Australia Post breach, Dec 2026. Review by mid-2027.'
);
INSERT INTO challenge_translations (challenge_id, language_code, prompt, options, explanation) VALUES (
  last_insert_rowid(),
  'en',
  'An email says your details were exposed in the Australia Post data breach. It offers free identity protection: just log in with your myGov details to switch it on. What do you do?',
  '[{"id":"a","label":"Log in. It mentions the breach that''s been on the news, so it''s probably real"},{"id":"b","label":"Reply and ask them to confirm the email is genuine"},{"id":"c","label":"Ignore the email. Check auspost.com.au yourself, or call IDCARE"},{"id":"d","label":"Tap the link to see if the site looks official, but don''t log in yet"}]',
  'Fake breach notices arrive soon after every big breach, and mentioning real news is how they look believable. No genuine company needs your myGov login to protect you. Replying or even opening the link tells the scammer your email works, and the page may be built to steal details. Find the company''s real website yourself. For free, confidential help, call IDCARE, the national identity and cyber support service, on 1800 595 160.'
);

------------------------------------------------------------------------------
-- 19. Scenario — "safe account" call from someone who knows your details
------------------------------------------------------------------------------
INSERT INTO challenges (key, type, category, difficulty, correct_answer, metadata, source_note) VALUES (
  'safe_account_call_01',
  'scenario',
  'bank impersonation / safe-account scam',
  3,
  'd',
  '{"visual_hint":null}',
  'Safe-account scam pattern (Scamwatch, NASC); breach data used to make calls convincing. Review by mid-2027.'
);
INSERT INTO challenge_translations (challenge_id, language_code, prompt, options, explanation) VALUES (
  last_insert_rowid(),
  'en',
  'A caller says she''s from your bank''s fraud team. She knows your full name, home address and mobile number. She says your account was caught up in a data breach, and you need to move your savings to a ''safe account'' today while they fix it. What do you do?',
  '[{"id":"a","label":"Move the money. She knew all my details, so she must be from the bank"},{"id":"b","label":"Ask her to confirm your date of birth first"},{"id":"c","label":"Move half, just to be safe"},{"id":"d","label":"Hang up and call your bank on the number on the back of your card"}]',
  'Banks never ask you to move money to a ''safe account''. Your name, address and phone number aren''t proof of anything: they may have been exposed in a data breach, and a date of birth can be leaked too. Hang up and call the number on the back of your card. If you''ve already moved money, call your bank straight away. The faster you call, the better the chance of getting it back.'
);

------------------------------------------------------------------------------
-- Update: real_auspost_sms_01 explanation (match "open the app" advice)
------------------------------------------------------------------------------
UPDATE challenge_translations
SET explanation = 'This one''s real. It doesn''t ask for payment, personal details or a login, and the link is auspost.com.au. But since the Australia Post data breach, scammers know real customers'' names and addresses, so a fake can look just as genuine. The safest habit: don''t tap links in delivery texts. Open the AusPost app, or type auspost.com.au yourself.'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'real_auspost_sms_01');

------------------------------------------------------------------------------
-- Update: password pattern year (Summer2025! is now last year's pattern)
------------------------------------------------------------------------------
UPDATE challenges
SET metadata = replace(metadata, 'Summer2025!', 'Summer2026!')
WHERE key = 'password_length_vs_complexity_01';

UPDATE challenge_translations
SET explanation = replace(explanation, 'Summer2025!', 'Summer2026!')
WHERE challenge_id = (SELECT id FROM challenges WHERE key = 'password_length_vs_complexity_01');

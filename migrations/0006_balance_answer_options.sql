-- Balance multiple-choice options so the right answer isn't given away by
-- being the longest, most specific or in capitals. Wrong options are rewritten
-- to be more tempting. Option ids and correct answers are unchanged, so past
-- completions still match. (The app also shuffles option order from this
-- release.)
--
-- Apostrophes inside literals are doubled per SQL convention.

UPDATE challenge_translations
SET options = '[{"id":"a","label":"Post a warning on social media so others don''t fall for it"},{"id":"b","label":"Call your bank now, on the number on the back of your card"},{"id":"c","label":"Message the scammer and ask for the money back"},{"id":"d","label":"Wait a day to see if the bank reverses it"}]'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'just_been_scammed_01');

UPDATE challenge_translations
SET options = '[{"id":"a","label":"Read them the code so they can stop the fraud"},{"id":"b","label":"Hang up and call your bank on the number on your card"},{"id":"c","label":"Read out only the last three digits"},{"id":"d","label":"Ask for their staff ID, then read them the code"}]'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'unexpected_2fa_code_01');

UPDATE challenge_translations
SET options = '[{"id":"a","label":"Send it. Lisa''s reliable and it''s only till Friday"},{"id":"b","label":"Reply and ask what''s happened before deciding"},{"id":"c","label":"Call Lisa on her usual number to check it''s her"},{"id":"d","label":"Ask her a question only the real Lisa would know"}]'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'facebook_friend_loan_01');

UPDATE challenge_translations
SET options = '[{"id":"a","label":"Send it. That''s definitely his voice"},{"id":"b","label":"Hang up and call your son back on his usual number"},{"id":"c","label":"Ask the ''lawyer'' to call you back on a landline first"},{"id":"d","label":"Send half now and the rest once he calls back"}]'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'ai_voice_call_01');

UPDATE challenge_translations
SET options = '[{"id":"a","label":"Scan it. It''s on an official council meter"},{"id":"b","label":"Don''t scan. Pay with the council''s app or at the meter"},{"id":"c","label":"Scan it, but only pay a small amount to test the site"},{"id":"d","label":"Scan it, then check the web address looks right before paying"}]'
WHERE language_code = 'en'
  AND challenge_id = (SELECT id FROM challenges WHERE key = 'qr_code_parking_01');

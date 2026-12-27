# Fluency Bot (GitHub Actions)

The AI tutor for Mr. Fluency Academy's **Fluency Hub** (https://mrfluency.higgsfield.app/hub).
It runs on a schedule in GitHub Actions (`.github/workflows/fluency-bot.yml`), about 50 minutes every half hour.

- No password or key is stored here. Each run proves itself to the hub with GitHub's signed OIDC token
  (this repository, `main`, this workflow only); the hub then hands over Mr. Ali's Google AI key.
- The bot's memory (cursors, what was already posted) is kept in the hub (`hub_bot_kv`).

What it does:
- Bilingual (English + Arabic) feedback on every student voice and text message in class groups.
- Two spoken questions a day per group (morning and evening), calling students by name.
- Watches each class video Mr. Ali uploads, then posts a bilingual class summary and the homework he gave
  (Arabic or English), adds it to the Homework list, and reminds the group the next day.
- A weekly check-in per group: thanks active students by name, nudges the quiet ones, reminds everyone that
  Mr. Ali follows their progress and that they can message him privately.
- Marks homework, answers private chats with the bot, grows the Live Speaker's question bank.

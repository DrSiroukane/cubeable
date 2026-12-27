# What is unclear

Somebody who does not understand a step can write it down: on the Learn tab, below the step where they stopped, and on the Me tab. That opens a Google Form in another tab. It needs no account, and only the owner of the form can read the answers.

The app fills in one answer: the last step that was open, the language, the size of the screen and the version of the app. The form shows it before anything is sent.

**Without the link of a form, the app does not offer it.**

## Turn it on

1. Make a form on [forms.google.com](https://forms.google.com) with a paragraph for what is unclear, and a short answer for where it was.
2. In its settings, do not collect email addresses, and do not limit it to one response, as both need an account.
3. Publish it, for anyone with the link.
4. In the menu of the form, choose "Get pre-filled link", write `PLACE` as the answer to where it was, and copy the link.
5. Put the link in `src/features/feedback/form.js`. To try one first, start the app with `VITE_FEEDBACK_FORM`.

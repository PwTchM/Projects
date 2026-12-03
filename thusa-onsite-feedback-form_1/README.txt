THUSA Onsite Resource Feedback Form
====================================
Contents
  index.html                 - the feedback form (open this)
  assets/css/styles.css      - THUSA styling (Pantone 214C #D41367 + black)
  assets/js/form.js          - rating questions, validation and submission
  assets/img/thusa-logo.png  - THUSA logo

How to use
  1. Keep index.html and the assets folder together in the same folder.
  2. Upload the whole folder to your web host (or open index.html locally to preview).
  3. Submissions are sent via FormSubmit to farai.pawandiwa@thusa.co.za, cc hr@thusa.co.za.

First-time activation (FormSubmit)
  The first submission triggers an activation email to farai.pawandiwa@thusa.co.za.
  Click the link in that email once; after that, submissions are delivered.

Replacing the logo
  Overwrite assets/img/thusa-logo.png with a new file of the same name.

Troubleshooting "Something went wrong sending your feedback"
  - The form will NOT send if index.html is opened by double-clicking it (file://).
    It must be hosted on a website (https://...). To test locally, run in this folder:
        python -m http.server 8000      then browse to http://localhost:8000
  - The first submission sends an activation email to farai.pawandiwa@thusa.co.za.
    Click "Activate Form" in that email (check Junk/Quarantine), then submit again.
  - If AJAX is blocked by a firewall/browser, the form now falls back to a normal post.

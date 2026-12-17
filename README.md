# Simple Math

[Open Simple Math](https://simple-math-sepia.vercel.app/) · [Go straight to colouring pages](https://simple-math-sepia.vercel.app/#colouring)

Make a single A4 page for a child to solve or colour. Choose an activity, preview the page, then print, download or share it. Maths worksheets and the five built-in colouring pictures work without an account.

| Activity | What fits on one page | What you can choose |
| --- | --- | --- |
| Addition & Subtraction | 25 vertical problems in a 5 × 5 grid | Number size, operation mix and borrowing |
| Word Problems | 10 stories with space for number sentences and answers | Beginner, Intermediate or Advanced |
| Colouring Pages | One black-and-white picture | A quick pick or a custom drawing |

## Addition & Subtraction

The default page has **10 additions and 15 subtractions**. Of the 15 subtractions, **12 require borrowing**.

- **Number size** sets the operands to two or three digits. Answers range from 1 to 100 or 1 to 1,000 respectively.
- **Addition** changes the mix in steps of 4%, equivalent to one question. Choose 0% for all subtraction or 100% for all addition.
- **Borrowing** applies only to subtraction. The page shows the resulting count, rounded to the nearest whole question. The slider is disabled for addition-only practice.

Changing a setting generates a new page immediately. Select **Generate worksheet** to keep the settings and get fresh questions.

## Word Problems

Choose a difficulty, then ask the child to write a number sentence and an answer for each story. The answer key shows the complete equation.

| Difficulty | Practice | Example number sentence |
| --- | --- | --- |
| Beginner | One step with numbers up to 20 | 12 + 5 = 17 |
| Intermediate | One step with two-digit numbers and an answer up to 100 | 48 − 16 = 32 |
| Advanced | Two steps using both addition and subtraction | 42 + 15 − 8 = 49 |

## Colouring Pages

**Quick picks** include My Melody, Stitch, Dinosaur, Unicorn and Rocket. Select a picture to preview it immediately.

**Custom drawings** use Puter to generate up to three outlines for the same character in different scenes.

1. Type a character or idea, tap **Barbie** or **Gabby**, or choose **Surprise me** to fill the field with a suggested idea. You can edit it before generating.
2. Select **Connect to Puter** and sign in if prompted.
3. Select **Create 3 pages**. Previews appear as the drawings finish.
4. Select a thumbnail. Only the selected picture appears in the printout or PDF.

A grown-up should handle sign-in and review the drawings. Puter receives the idea and uses the signed-in account’s allowance for up to three images. Keep personal details out of the prompt. Quick picks remain available if the service is unavailable.

## Print, download or share

**To save a matching answer key**, download the blank maths worksheet first. Select **Answer key** and download again before changing settings, generating another set or refreshing the page. Select **Hide answers** to return to the student copy.

- **Print** opens the device’s print dialog. Choose A4 paper.
- **Download PDF** saves the current view. Arithmetic files are named `Simple-Math.pdf` and `Answer-Key.pdf`. Story filenames include the difficulty, such as `Word-Problems-Beginner-Answers.pdf`. Colouring filenames include the picture name.
- **Share** opens the device’s share menu when it supports PDF files. Otherwise the PDF downloads so you can send it from your files.

## Schedule automatic printing on macOS

Automatic printing is available for **Addition & Subtraction** only. The Mac uses the saved worksheet settings and the Toronto date to generate the day’s questions, so they can differ from the browser preview. The browser can stay closed. Any separate ChatGPT PDF schedule runs independently.

1. Add your printer to macOS and confirm it can print on A4 paper.
2. Choose your worksheet settings, open **Print schedule**, and select the days and time. The default is Monday through Friday at 3:28 p.m.
3. Select **Download Mac schedule** and save the file in your Mac’s Downloads folder.
4. Review the downloaded script, then run this command in Terminal.

   ```bash
   bash ~/Downloads/MathSchedule.sh
   ```

5. Enter the exact printer queue name shown after the word `printer`. The installer opens a preview and registers a per-user job with `launchd`.

Keep the Mac awake and signed in with the printer available at the scheduled time. The trigger uses the Mac’s local clock, while the script checks the date and time in Toronto. Use a Mac set to Toronto time for consistent results.

After installation, you can also save today’s scheduled worksheet without sending a print job. Run this in Terminal to write the file to Downloads.

```bash
bash "$HOME/Library/Application Support/SimpleMath/print.sh" pdf > "$HOME/Downloads/Simple-Math-$(TZ=America/Toronto date +%F).pdf"
```

The scheduler records a dated `.sent` file after the print queue accepts a job to avoid submitting it twice that day. This records submission only. Check the printer for physical output.

To change the schedule or difficulty, download and run a new script. It replaces the previous Simple Math print job. To stop automatic printing, run

```bash
bash "$HOME/Library/Application Support/SimpleMath/print.sh" remove
```

This removes the scheduled job and leaves previously generated PDFs on the Mac. For troubleshooting, check `~/Library/Application Support/SimpleMath/errors.log`.

## Run locally

The site uses plain HTML, CSS, and JavaScript. No build step is required. From the repository root, start a local HTTP server so the schedule template can load.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). To deploy on a static host, serve the files below together from the same directory.

| File | Purpose |
| --- | --- |
| `index.html` | Interface, pink theme, and A4 print layout |
| `app.js` | Problem generation, answer key, PDF export, sharing, and schedule configuration |
| `schedule.txt` | Template for the downloadable macOS print script |
| `colour.js`, `colouring.png` | Quick picks and A4 picture export |
| `custom.js` | Optional Puter generation and previews |

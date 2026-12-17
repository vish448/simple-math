# Simple Math

[Open the worksheet generator](https://simple-math-sepia.vercel.app)

Create a one-page A4 worksheet with arithmetic exercises or word problems. Parents and teachers can print a blank copy, share a PDF, and keep a matching answer key.

## Choose a worksheet

- **Addition & Subtraction** creates 25 vertical questions and supports the Mac print schedule.
- **Word Problems** creates 10 stories. Beginner uses one step up to 20. Intermediate uses two-digit numbers. Advanced uses two steps with both operations. All answers fall between 1 and 100.

Select **Answer key** to see a number sentence for each story. Print, download, and share work in either tab.

## Make an arithmetic worksheet

1. Choose **2 digits** or **3 digits**. Answers stay between 1 and 100 or between 1 and 1,000, respectively.
2. Set **Addition** to choose the percentage of addition problems. The remaining problems are subtraction.
3. Set **Borrowing** to choose how many subtraction problems require regrouping. The count rounds to the nearest whole problem.
4. Select **Generate worksheet** for a fresh set with the same settings.

The default worksheet has 10 additions and 15 subtractions. Of those 15 subtractions, 12 require borrowing.

**Keep a matching answer key.** Download the blank worksheet first, then select **Answer key** and download again. Changing a setting, refreshing the page, or generating another worksheet replaces the current questions.

## Print or share

- **Print** opens the device’s print dialog. Choose A4 paper.
- **Download PDF** saves the current view as `Simple-Math.pdf` or `Answer-Key.pdf`.
- **Share** opens the device’s share menu when file sharing is supported. Otherwise, the PDF downloads so you can send it from your files.

Select **Hide answers** before sending a student copy. Recipients can print the attached PDF without opening the website.

## Schedule automatic printing on macOS

The optional Mac scheduler generates a fresh worksheet each selected day using the chosen difficulty. The scheduled questions can differ from the browser preview. The browser can stay closed.

1. Add your printer to macOS and confirm it can print on A4 paper.
2. Choose your worksheet settings, open **Print schedule**, and select the days and time. The default is Monday through Friday at 3:28 p.m.
3. Select **Download Mac schedule** and save the file in your Mac’s Downloads folder.
4. Review the downloaded script, then run this command in Terminal.

   ```bash
   bash ~/Downloads/MathSchedule.sh
   ```

5. Enter the exact printer queue name shown after the word `printer`. The installer opens a preview and registers a per-user job with `launchd`.

Keep the Mac awake and signed in with the printer available at the scheduled time. The trigger uses the Mac’s local clock, while the script checks the date and time in Toronto. Use a Mac set to Toronto time for consistent results.

To change the schedule or difficulty, download and run a new script. It replaces the previous Simple Math print job. To stop automatic printing, run

```bash
bash "$HOME/Library/Application Support/SimpleMath/print.sh" remove
```

This removes the scheduled job and leaves previously generated PDFs on the Mac. For troubleshooting, check `~/Library/Application Support/SimpleMath/errors.log`.

## Colouring pages

Open [Colouring Pages](https://simple-math-sepia.vercel.app/#colouring) and choose a quick pick to print without an account. For custom drawings, enter a character or use Surprise me, connect to Puter, sign in and create up to three options. Puter receives the idea and uses the signed-in account’s allowance. Select a thumbnail to print or download the page.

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

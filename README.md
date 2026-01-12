
# AWS Cloud Practitioner Essentials Quiz 

A simple, exam‑style web quiz built with HTML/CSS/JS. Questions are stored in `questions.json`. Progress and score are saved in `localStorage`. No backend required.

## Features
- Practice & Exam modes
- Domain filters (Cloud Concepts, Security & Compliance, Technology, Pricing & Billing)
- Multiple‑choice questions with explanations
- Per‑question timer (practice) and global timer (exam)
- Score & progress tracking
- Review answers after finishing
- Export results to CSV
- Works offline once loaded

## Run Locally
1. **Download or clone** this repository.
2. Open a terminal in the project folder and start a tiny local server:
   - **Python 3 (built‑in):**
     ```bash
     python -m http.server 8080
     ```
     Then visit: http://localhost:8080
   - **Node (optional):**
     ```bash
     npx http-server .
     ```
3. Open `index.html` in your browser.
4. Edit `questions.json` to add more items. 

## Deploy Free on GitHub Pages
1. Create a GitHub repository and push these files.
2. In GitHub **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main` (or `master`), folder `/root`
3. Wait for the build to complete. Your site will be available at:
   ```
   https://<your-username>.github.io/aws-ccp-quiz/
   ```
4. Share the link with your friends that are also studying.

## Writing Good Questions
- Align with official AWS exam domains.
- Use clear, single‑best‑answer.
- Add short explanations that reinforce core ideas (e.g., shared responsibility, serverless, pricing models).

## Configurable Settings
- Practice per‑question timer: `script.js` → `state.perQuestionSeconds`
- Exam total minutes: Start screen input (default 60)
- Exam question count: Start screen input (default 30)

## Accessibility
- Keyboard navigation (Tab/Enter/Space) is supported.
- Contrast‑friendly theme.

## License
For study use. 

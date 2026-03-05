/**
 * Working Hours Middleware
 * -------------------------
 * Allows access only during business hours:
 *   • Monday – Friday
 *   • 09:00 – 17:00 (server local time)
 *
 * Outside those hours a styled "unavailable" page is returned.
 */
function workingHoursMiddleware(req, res, next) {
    const now = new Date();
    const day = now.getDay();       // 0 = Sunday, 6 = Saturday
    const hour = now.getHours();    // 0 – 23

    const isWeekday = day >= 1 && day <= 5;
    const isDuringHours = hour >= 9 && hour < 0;

    if (isWeekday && isDuringHours) {
        return next();
    }

    // Build a nicely‑styled "closed" page
    res.status(403).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Outside Working Hours</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f0c29, #060511ff, #24243e);
          color: #e2e8f0;
          padding: 2rem;
        }

        .card {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(18px);
          border-radius: 20px;
          max-width: 540px;
          width: 100%;
          padding: 3rem 2.5rem;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
          animation: fadeIn 0.8s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .icon {
          font-size: 4rem;
          margin-bottom: 1.2rem;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.12); }
        }

        h1 {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        p {
          font-size: 1rem;
          line-height: 1.7;
          color: #94a3b8;
          margin-bottom: 0.6rem;
        }

        .hours-badge {
          display: inline-block;
          margin-top: 1.4rem;
          padding: 0.6rem 1.4rem;
          border-radius: 50px;
          background: rgba(124, 58, 237, 0.18);
          border: 1px solid rgba(124, 58, 237, 0.35);
          font-weight: 600;
          font-size: 0.92rem;
          color: #c4b5fd;
          letter-spacing: 0.3px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="icon">🕐</div>
        <h1>We're Currently Closed</h1>
        <p>The website is only available during working hours.</p>
        <p>Please come back during our office hours and we'll be happy to help.</p>
        <span class="hours-badge">Mon – Fri &nbsp;•&nbsp; 09:00 – 17:00</span>
      </div>
    </body>
    </html>
  `);
}

module.exports = workingHoursMiddleware;

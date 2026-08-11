# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Backend Dependencies

Open **Terminal 1** (Command Prompt or PowerShell):

```bash
cd "D:/stock model/stock-prediction-app/backend"
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Step 2: Install Frontend Dependencies

Open **Terminal 2**:

```bash
cd "D:/stock model/stock-prediction-app/frontend"
npm install
```

### Step 3: Run Both Servers

**In Terminal 1** (Backend):
```bash
cd "D:/stock model/stock-prediction-app/backend"
venv\Scripts\activate
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**In Terminal 2** (Frontend):
```bash
cd "D:/stock model/stock-prediction-app/frontend"
npm run dev
```

### Access the Application

Open your browser and go to: **http://localhost:5173**

---

## Try These Stock Tickers

- **AAPL** - Apple Inc.
- **TSLA** - Tesla
- **MSFT** - Microsoft
- **GOOGL** - Google
- **AMZN** - Amazon
- **NVDA** - NVIDIA
- **META** - Meta (Facebook)
- **RELIANCE.NS** - Reliance Industries (NSE)

---

## Quick Test

1. Enter "AAPL" in the ticker field
2. Select "1 Week" prediction period
3. Click "Generate Prediction"
4. Wait 10-15 seconds for model training
5. View your prediction results!

---

## Troubleshooting

**Backend won't start?**
- Make sure Python 3.9+ is installed: `python --version`
- Activate virtual environment first
- Check if port 8000 is available

**Frontend won't start?**
- Make sure Node.js 16+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again
- Check if port 5173 is available

**CORS errors?**
- Make sure backend is running on port 8000
- Make sure frontend is running on port 5173
- Check browser console for specific errors

**No data for ticker?**
- Verify the ticker symbol is correct
- Some international stocks need suffixes (e.g., `.NS` for India, `.L` for London)
- Try a major US stock like AAPL or MSFT first

---

## API Documentation

Once backend is running, view API docs at:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## Need Help?

1. Check the full **README.md** for detailed documentation
2. Review **PROJECT_STRUCTURE.md** for architecture overview
3. All code files have detailed comments explaining functionality

---

**Happy Predicting! 📈**

Remember: This is for educational purposes only. Do not use for real trading decisions.

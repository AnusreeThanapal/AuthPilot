# Setup dependencies
function setup {
    .\venv\Scripts\pip install -r requirements.txt
    .\venv\Scripts\pip install -r requirements-dev.txt
}

# Run pytest
function test {
    .\venv\Scripts\pytest -x -q
}

# Run API
function run-api {
    .\venv\Scripts\uvicorn app.main:app --reload --port 8000
}

# Run Web
function run-web {
    Set-Location frontend
    npm run dev
    Set-Location ..
}


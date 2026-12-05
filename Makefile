.PHONY: setup test run-api run-web

setup:
	python -m pip install -r requirements.txt
	python -m pip install -r requirements-dev.txt

test:
	pytest -x -q

run-api:
	uvicorn app.main:app --reload --port 8000

run-web:
	cd frontend && npm run dev


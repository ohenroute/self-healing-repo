.PHONY: install lint test test-watch start clean

install:
	npm install

lint: install
	npx eslint src/ test/

test: install
	npx vitest run

test-watch: install
	npx vitest

start: install
	@echo "Starting server at http://localhost:3000"
	npx serve . -l 3000

clean:
	rm -rf node_modules

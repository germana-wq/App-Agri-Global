
from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # Log in
    page.goto("http://localhost:3000")
    page.fill("input[name='username']", "admin")
    page.fill("input[name='password']", "GAS1234")
    page.click("button[type='submit']")
    page.wait_for_selector("text=Panel de Control")

    # Create a new ensayo
    page.click("text=Nuevo Ensayo")
    page.fill("input[name='campaign']", "2024")
    page.fill("input[name='region']", "Sudeste")
    page.fill("input[name='country']", "Argentina")
    page.fill("input[name='crop']", "Soja")
    page.fill("input[name='name']", "Ensayo de Soja")
    page.click("button[type='submit']")

    # Take a screenshot of the dashboard
    page.wait_for_selector("text=Ensayo de Soja")
    page.screenshot(path="jules-scratch/verification/dashboard.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

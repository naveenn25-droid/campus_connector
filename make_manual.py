import asyncio
from playwright.async_api import async_playwright
from pptx import Presentation
from pptx.util import Inches
import os
import time

async def capture_screenshots():
    print("Starting browser...")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1280, "height": 720})
        page = await context.new_page()

        os.makedirs("screenshots", exist_ok=True)

        print("Capturing Home...")
        await page.goto("http://localhost:5173/")
        await page.wait_for_timeout(2000)
        await page.screenshot(path="screenshots/home.png")

        print("Capturing Explore...")
        await page.goto("http://localhost:5173/explore")
        await page.wait_for_timeout(2000)
        await page.screenshot(path="screenshots/explore.png")

        print("Capturing Register...")
        await page.goto("http://localhost:5173/register")
        await page.wait_for_timeout(2000)
        await page.screenshot(path="screenshots/register.png")
        
        # Fill register form
        try:
            print("Registering user...")
            timestamp = int(time.time())
            await page.locator('input').nth(0).fill(f"testuser_{timestamp}")
            await page.locator('input').nth(1).fill(f"testuser_{timestamp}@example.com")
            await page.locator('input').nth(2).fill("Password.123")
            await page.click('button')
            await page.wait_for_timeout(3000)
        except Exception as e:
            print(f"Error during registration: {e}")

        # Assuming we are logged in or redirected to dashboard/home, let's go to Dashboard explicitly
        print("Capturing Dashboard...")
        await page.goto("http://localhost:5173/dashboard")
        await page.wait_for_timeout(2000)
        await page.screenshot(path="screenshots/dashboard.png")
        
        print("Capturing Upload...")
        await page.goto("http://localhost:5173/upload")
        await page.wait_for_timeout(2000)
        await page.screenshot(path="screenshots/upload.png")

        await browser.close()

def create_ppt():
    print("Creating PPT...")
    prs = Presentation()

    slides_data = [
        {"title": "Welcome to Campus Connector", "image": "screenshots/home.png", "text": "This is the landing page. It introduces the student peer-to-peer knowledge exchange platform."},
        {"title": "Explore Educational Content", "image": "screenshots/explore.png", "text": "Browse all available courses, files, and educational materials from other students."},
        {"title": "Create an Account", "image": "screenshots/register.png", "text": "Sign up to get 64 days of access to learning materials!"},
        {"title": "Your Dashboard", "image": "screenshots/dashboard.png", "text": "Manage your profile, view your purchased or uploaded content."},
        {"title": "Upload Material", "image": "screenshots/upload.png", "text": "Share your own notes and materials with the Campus Connector community."}
    ]

    # Title Slide
    title_slide_layout = prs.slide_layouts[0]
    slide = prs.slides.add_slide(title_slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    title.text = "Campus Connector - User Manual"
    subtitle.text = "A guide on how to use the web application"

    for step in slides_data:
        try:
            if not os.path.exists(step["image"]):
                print(f"Skipping {step['image']} - not found.")
                continue

            slide_layout = prs.slide_layouts[5] # Title only
            slide = prs.slides.add_slide(slide_layout)
            
            title = slide.shapes.title
            title.text = step["title"]

            # Add Image
            img_path = step["image"]
            left = Inches(1)
            top = Inches(1.5)
            width = Inches(8)
            pic = slide.shapes.add_picture(img_path, left, top, width=width)
            
            # Add text box
            txBox = slide.shapes.add_textbox(Inches(1), Inches(6.2), Inches(8), Inches(1))
            tf = txBox.text_frame
            tf.text = step["text"]
        except Exception as e:
            print(f"Error adding slide for {step['title']}: {e}")

    output_path = "Campus_Connector_Manual.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully as {output_path}!")

async def main():
    await capture_screenshots()
    create_ppt()

if __name__ == "__main__":
    asyncio.run(main())

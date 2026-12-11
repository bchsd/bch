# Bridges Community House Website

A static website built with Docusaurus 3 and hosted on GitHub Pages.

Website URL: https://bridgescommunityhouse.org/

## Main configuration file:

     docusaurus.config.js

## Instruction

1. Install Dependencies

After cloning the repository or downloading the source code, navigate to the project directory:

     cd bch

Install dependencies:

     npm install

2. Run Locally

Start the Docusaurus development server:

     npm run start

Open your browser:

     http://localhost:3000


The development server automatically reloads when source files are modified.

3. Build Locally

Generate the production static website:

     npm run build

The generated static files will be available in:

     build/

Preview Production Build

     npm run serve

Open:

     http://localhost:3000

Clear Cache (Optional)

If you encounter build or development issues:

     npm run clear

Then rebuild:

     npm run build

4. Push Changes to GitHub

After modifying the website, commit and push your changes.


5. GitHub Pages Deployment

The project uses GitHub Actions for automatic deployment.

After pushing changes to the main branch:

Open your GitHub repository.
Navigate to the Actions tab.
Check the deployment workflow.
Wait for the build and deployment to complete successfully.

GitHub Pages will automatically publish the updated website.

GitHub Pages Settings

Ensure the repository is configured as follows:

Repository Settings
    └── Pages
         └── Build and deployment
              └── Source: GitHub Actions

6. Daily Development Workflow


## Typical workflow when updating the website:

### 1. Pull the latest changes
git pull origin main

### 2. Start local development
npm run start

### 3. Build and verify the website
npm run build

### 4. Check modified files
git status

### 5. Stage changes
git add .

### 6. Commit changes
git commit -m "Update website content"

### 7. Push to GitHub
git push origin main

## Notes:
GitHub Actions will automatically build and deploy the updated website.

Technology: Docusaurus 3 · React · CSS · GitHub Pages

Deployment: GitHub Actions

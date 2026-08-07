@echo off
setlocal enabledelayedexpansion

echo ===================================================
echo   Future_Music: GitHub Sync ^& Firebase Deployment
echo ===================================================
echo.

:: Step 1: Sync Git Remotes
echo [1/4] Fetching latest changes from GitHub...
git fetch origin main
git fetch upstream main

git pull origin main --no-rebase --no-edit
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Pulling from origin failed. Please resolve conflicts or check connection.
    exit /b %ERRORLEVEL%
)

git merge upstream/main --allow-unrelated-histories -m "Merge upstream changes from Future_Music-Official" --no-edit
if %ERRORLEVEL% NEQ 0 (
    echo [NOTICE] Merge from upstream had conflicts or is already up to date.
)

echo [SUCCESS] GitHub repositories fetched and synced.
echo.

:: Step 2: Build and Validate
echo [2/4] Validating content and building Next.js project...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Next.js build failed! Aborting deployment.
    exit /b %ERRORLEVEL%
)
echo [SUCCESS] Production build completed.
echo.

:: Step 3: Push to GitHub Remotes
echo [3/4] Pushing updated main branch to GitHub remotes...
git push origin main
git push upstream main
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Git push encountered an issue. Proceeding to Firebase deployment...
) else (
    echo [SUCCESS] Pushed latest main to origin and upstream remotes.
)
echo.

:: Step 4: Firebase Deployment
echo [4/4] Deploying static build to Firebase Hosting...
call npx firebase-tools deploy --only hosting
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Firebase deployment failed!
    exit /b %ERRORLEVEL%
)

echo.
echo ===================================================
echo   [SUCCESS] Workflow completed successfully!
echo   Live URL: https://future-music.web.app/
echo ===================================================

# test-api.ps1
Write-Host "=== Testing Task Manager API ===" -ForegroundColor Cyan

# Base URL
$baseUrl = "http://localhost:5000/api/v1"

# 1. Test Health Endpoint
Write-Host "`n1. Testing Health Endpoint..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health"
    Write-Host "✅ Health Check: " -NoNewline
    Write-Host $health.message -ForegroundColor Green
} catch {
    Write-Host "❌ Health Check Failed: $_" -ForegroundColor Red
    exit
}

# 2. Register a User
Write-Host "`n2. Registering Test User..." -ForegroundColor Yellow
$registerBody = @{
    name = "API Tester"
    email = "tester@example.com"
    password = "test123"
} | ConvertTo-Json

try {
    $register = Invoke-RestMethod -Uri "$baseUrl/auth/register" `
        -Method Post `
        -Body $registerBody `
        -ContentType "application/json"
    Write-Host "✅ Registration Successful!" -ForegroundColor Green
    Write-Host "   User: $($register.data.user.email)"
    Write-Host "   Role: $($register.data.user.role)"
} catch {
    if ($_.Exception.Response.StatusCode -eq 409) {
        Write-Host "⚠️  User already exists (continuing...)" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Registration Failed: $_" -ForegroundColor Red
    }
}

# 3. Login
Write-Host "`n3. Logging in..." -ForegroundColor Yellow
$loginBody = @{
    email = "tester@example.com"
    password = "test123"
} | ConvertTo-Json

try {
    $login = Invoke-RestMethod -Uri "$baseUrl/auth/login" `
        -Method Post `
        -Body $loginBody `
        -ContentType "application/json"
    Write-Host "✅ Login Successful!" -ForegroundColor Green
    $token = $login.data.token
    Write-Host "   Token obtained successfully"
} catch {
    Write-Host "❌ Login Failed: $_" -ForegroundColor Red
    exit
}

# 4. Get User Profile
Write-Host "`n4. Getting User Profile..." -ForegroundColor Yellow
$headers = @{ "Authorization" = "Bearer $token" }

try {
    $profile = Invoke-RestMethod -Uri "$baseUrl/auth/me" `
        -Method Get `
        -Headers $headers
    Write-Host "✅ Profile Retrieved!" -ForegroundColor Green
    Write-Host "   Name: $($profile.data.user.name)"
    Write-Host "   Email: $($profile.data.user.email)"
} catch {
    Write-Host "❌ Profile Failed: $_" -ForegroundColor Red
}

# 5. Create a Task
Write-Host "`n5. Creating a Task..." -ForegroundColor Yellow
$taskBody = @{
    title = "Test API Task"
    description = "This task was created via API testing"
    priority = "high"
    status = "pending"
} | ConvertTo-Json

try {
    $task = Invoke-RestMethod -Uri "$baseUrl/tasks" `
        -Method Post `
        -Body $taskBody `
        -Headers $headers `
        -ContentType "application/json"
    Write-Host "✅ Task Created!" -ForegroundColor Green
    Write-Host "   Title: $($task.data.task.title)"
    $taskId = $task.data.task._id
} catch {
    Write-Host "❌ Task Creation Failed: $_" -ForegroundColor Red
}

# 6. Get All Tasks
Write-Host "`n6. Getting All Tasks..." -ForegroundColor Yellow
try {
    $tasks = Invoke-RestMethod -Uri "$baseUrl/tasks" `
        -Method Get `
        -Headers $headers
    Write-Host "✅ Tasks Retrieved!" -ForegroundColor Green
    Write-Host "   Total Tasks: $($tasks.data.stats.total)"
    Write-Host "   Pending: $($tasks.data.stats.pending)"
    Write-Host "   In Progress: $($tasks.data.stats.inProgress)"
    Write-Host "   Completed: $($tasks.data.stats.completed)"
} catch {
    Write-Host "❌ Failed to get tasks: $_" -ForegroundColor Red
}

Write-Host "`n=== API Testing Complete ===" -ForegroundColor Cyan
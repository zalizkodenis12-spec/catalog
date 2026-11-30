$ErrorActionPreference = "Stop"
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir
$photosDir = Join-Path $projectDir "photos"
$productsFile = Join-Path $projectDir "products.js"

$content = [System.IO.File]::ReadAllText($productsFile, [System.Text.Encoding]::UTF8)

1..14 | ForEach-Object {
    $folderName = "card-{0:D2}" -f $_
    $folderPath = Join-Path $photosDir $folderName
    if (Test-Path $folderPath) {
        # Спочатку шукаємо реальні фото (jpg, jpeg, png, webp)
        $realPhotos = Get-ChildItem -Path $folderPath -File | Where-Object {
            $_.Extension -match "^\.(jpg|jpeg|png|webp)$"
        } | Sort-Object Name

        if ($realPhotos.Count -gt 0) {
            $imgList = $realPhotos | ForEach-Object { "      `"photos/$folderName/$($_.Name)`"" }
        } else {
            $svgPhotos = Get-ChildItem -Path $folderPath -File | Where-Object {
                $_.Extension -match "^\.svg$"
            } | Sort-Object Name
            $imgList = $svgPhotos | ForEach-Object { "      `"photos/$folderName/$($_.Name)`"" }
        }

        if ($imgList.Count -gt 0) {
            $joined = $imgList -join ",`r`n"
            $pattern = "(?s)(folder:\s*`"$folderName`".*?images:\s*\[)(.*?)(\])"
            $content = [regex]::Replace($content, $pattern, "`$1`r`n$joined`r`n    `$3")
        }
    }
}

[System.IO.File]::WriteAllText($productsFile, $content, [System.Text.Encoding]::UTF8)
Write-Host "1. Всі фотографії з папок card-01 .. card-14 підключено до каталогу!" -ForegroundColor Green

# Автоматична відправка на GitHub (щоб Vercel сам оновив сайт)
try {
    git add .
    $status = git status --porcelain
    if ($status) {
        git commit -m "Update product photos and catalog"
        git push origin main
        Write-Host "2. Зміни автоматично відправлено на GitHub (Vercel оновить сайт за ~15 сек)!" -ForegroundColor Cyan
    } else {
        Write-Host "2. Нових змін для відправки на GitHub немає." -ForegroundColor Yellow
    }
} catch {
    Write-Host "Увага: локально фото оновлено, але не вдалося запушити на GitHub: $_" -ForegroundColor Yellow
}

Add-Type -AssemblyName System.Drawing

$uploadDir = "C:\Users\mfkha\.gemini\antigravity-ide\brain\4a028556-211b-4c4d-9f84-fc3a6b4bd965\.user_uploaded"
$outputDir = "c:\Users\mfkha\OneDrive\Desktop\MFKFINALEmine-main\public\images\custom-tailoring"

$files = Get-ChildItem -Path $uploadDir -Filter "media_*.png" | Sort-Object LastWriteTime -Descending | Select-Object -First 5

$idx = 1
foreach ($f in $files) {
    $bmp = [System.Drawing.Bitmap]::FromFile($f.FullName)
    $w = $bmp.Width
    $h = $bmp.Height

    # Central photo in ChatGPT gallery viewer is centered horizontally
    # Top is y=55, bottom is y=515
    $topY = 55
    $botY = 515
    $cropH = $botY - $topY

    # Detect the central image width (centered around w/2 = 512)
    # The side thumbnails have gaps or start around x < 200 and x > 820
    $midX = [int]($w / 2)
    $leftX = 307
    $rightX = 977

    # Fine-tune based on file aspect
    if ($idx -eq 1 -or $idx -eq 2 -or $idx -eq 3 -or $idx -eq 4) {
        $leftX = 307
        $cropW = 410 # Portrait photo centered
        # Check if photo is wider or narrower
        if ($idx -eq 3) { $leftX = 313; $cropW = 400 }
        if ($idx -eq 4) { $leftX = 307; $cropW = 410 }
    } else {
        $leftX = 308
        $cropW = 410
    }

    # Ensure valid rectangle within bitmap
    if (($leftX + $cropW) -gt $w) { $cropW = $w - $leftX }

    $rect = New-Object System.Drawing.Rectangle($leftX, $topY, $cropW, $cropH)
    $cropped = $bmp.Clone($rect, $bmp.PixelFormat)
    
    $outPath = Join-Path $outputDir "tailoring_photo_$idx.jpg"
    
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)
    
    $cropped.Save($outPath, $codec, $encoderParams)
    $cropped.Dispose()
    Write-Host "Saved: $outPath (${cropW}x${cropH})"

    $bmp.Dispose()
    $idx++
}

Add-Type -AssemblyName System.Drawing

$archiveDir = "c:\Users\mfkha\OneDrive\Desktop\MFKFINALEmine-main\public\images\archive"
$files = Get-ChildItem -Path $archiveDir -Filter "*.jpg"

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
# 82% quality is standard high-fidelity Web compression (sharp yet lightweight)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)

$totalOriginalSize = 0
$totalNewSize = 0

foreach ($file in $files) {
    $originalSize = $file.Length
    $totalOriginalSize += $originalSize

    $tempPath = "$($file.FullName).tmp.jpg"
    
    # Load image from file stream to avoid locking
    $stream = [System.IO.File]::OpenRead($file.FullName)
    $img = [System.Drawing.Image]::FromStream($stream)
    $stream.Close()
    $stream.Dispose()

    # If width > 1600, scale down proportionally for max web efficiency while preserving high DPI
    $maxDim = 1600
    $width = $img.Width
    $height = $img.Height

    if ($width -gt $maxDim -or $height -gt $maxDim) {
        if ($width -gt $height) {
            $newWidth = $maxDim
            $newHeight = [int]($height * ($maxDim / $width))
        } else {
            $newHeight = $maxDim
            $newWidth = [int]($width * ($maxDim / $height))
        }
        $newImg = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
        $g = [System.Drawing.Graphics]::FromImage($newImg)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $newWidth, $newHeight)
        $g.Dispose()
        $img.Dispose()
        $img = $newImg
    }

    $img.Save($tempPath, $jpegCodec, $encoderParams)
    $img.Dispose()

    $newSize = (Get-Item $tempPath).Length
    $totalNewSize += $newSize

    # Replace original with compressed file
    Move-Item -Path $tempPath -Destination $file.FullName -Force

    $pct = [math]::Round((1 - ($newSize / $originalSize)) * 100, 1)
    $origKB = [math]::Round($originalSize / 1KB, 0)
    $newKB = [math]::Round($newSize / 1KB, 0)
    Write-Host "Compressed $($file.Name): ${origKB}KB -> ${newKB}KB (${pct}% smaller)"
}

$origMB = [math]::Round($totalOriginalSize / 1MB, 2)
$newMB = [math]::Round($totalNewSize / 1MB, 2)
$totalPct = [math]::Round((1 - ($totalNewSize / $totalOriginalSize)) * 100, 1)

Write-Host "--------------------------------------------------"
Write-Host "DONE: Total archive size reduced from ${origMB}MB to ${newMB}MB (${totalPct}% total reduction)!"

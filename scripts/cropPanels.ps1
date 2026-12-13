Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile('C:\Users\kunda\.gemini\antigravity\brain\2c0920b4-bab9-494c-b01e-c9066afd77dc\.user_uploaded\media_1791083072680.jpg')
$outDir = "d:\Projects\kundan-portfolio\public\avatar"

# Panels definitions with pure image regions (avoiding all white divider lines)
# divider horizontal: y=339..343. So top: y=0..338 (height 339), bottom: y=344..681 (height 338)
$panels = @(
    @{ Name = "left"; Rect = New-Object System.Drawing.Rectangle(0, 0, 338, 338); Badge = New-Object System.Drawing.Rectangle(10, 9, 60, 32) },
    @{ Name = "top"; Rect = New-Object System.Drawing.Rectangle(344, 0, 334, 338); Badge = New-Object System.Drawing.Rectangle(11, 9, 60, 32) },
    @{ Name = "right"; Rect = New-Object System.Drawing.Rectangle(684, 0, 339, 338); Badge = New-Object System.Drawing.Rectangle(11, 9, 72, 32) },
    @{ Name = "bottom"; Rect = New-Object System.Drawing.Rectangle(0, 344, 508, 338); Badge = New-Object System.Drawing.Rectangle(10, 11, 90, 32) },
    @{ Name = "front"; Rect = New-Object System.Drawing.Rectangle(514, 344, 509, 338); Badge = New-Object System.Drawing.Rectangle(11, 11, 155, 32) }
)

foreach ($p in $panels) {
    $rect = $p.Rect
    $cropped = New-Object System.Drawing.Bitmap($rect.Width, $rect.Height)
    $g = [System.Drawing.Graphics]::FromImage($cropped)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $rect.Width, $rect.Height)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()

    $bx = $p.Badge.X - 2
    $by = $p.Badge.Y - 2
    $bw = $p.Badge.Width + 4
    $bh = $p.Badge.Height + 4
    
    # Mathematical linear gradient inpainting from boundary pixels
    for ($y = $by; $y -le ($by + $bh); $y++) {
        if ($y -ge 0 -and $y -lt $cropped.Height) {
            $leftX = [Math]::Max(0, $bx - 2)
            $rightX = [Math]::Min($cropped.Width - 1, $bx + $bw + 4)
            $leftCol = $cropped.GetPixel($leftX, $y)
            $rightCol = $cropped.GetPixel($rightX, $y)
            
            for ($x = $bx; $x -le ($bx + $bw); $x++) {
                if ($x -ge 0 -and $x -lt $cropped.Width) {
                    $t = ($x - $bx) / [double]$bw
                    $r = [int]($leftCol.R * (1 - $t) + $rightCol.R * $t)
                    $gVal = [int]($leftCol.G * (1 - $t) + $rightCol.G * $t)
                    $b = [int]($leftCol.B * (1 - $t) + $rightCol.B * $t)
                    $cropped.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($r, $gVal, $b))
                }
            }
        }
    }

    $savePath = Join-Path $outDir ($p.Name + ".jpg")
    $cropped.Save($savePath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $cropped.Dispose()
    Write-Host "Perfectly in-painted and saved $($p.Name)"
}

$src.Dispose()
Write-Host "All 5 avatar direction poses are pristine and ready!"

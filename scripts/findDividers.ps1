Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::FromFile('C:\Users\kunda\.gemini\antigravity\brain\2c0920b4-bab9-494c-b01e-c9066afd77dc\.user_uploaded\media_1791083072680.jpg')

$foundMinX = 9999; $foundMaxX = 0; $foundMinY = 9999; $foundMaxY = 0
for ($y = 10; $y -lt 45; $y++) {
    for ($x = 345; $x -lt 430; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 230 -and $c.G -gt 230 -and $c.B -gt 230) {
            if ($x -lt $foundMinX) { $foundMinX = $x }
            if ($x -gt $foundMaxX) { $foundMaxX = $x }
            if ($y -lt $foundMinY) { $foundMinY = $y }
            if ($y -gt $foundMaxY) { $foundMaxY = $y }
        }
    }
}
Write-Host "Top badge: X: $foundMinX to $foundMaxX, Y: $foundMinY to $foundMaxY"
$bmp.Dispose()

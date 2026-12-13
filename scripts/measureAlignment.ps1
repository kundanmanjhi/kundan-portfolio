Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("d:\Projects\kundan-portfolio\public\avatar\front.jpg")
$c = $img.GetPixel(250, 250)
Write-Host "front (250, 250): R=$($c.R), G=$($c.G), B=$($c.B)"
$img.Dispose()

Add-Type -AssemblyName System.Drawing

$srcFront = [System.Drawing.Bitmap]::FromFile("d:\Projects\kundan-portfolio\public\avatar\front.jpg")
$srcBottom = [System.Drawing.Bitmap]::FromFile("d:\Projects\kundan-portfolio\public\avatar\bottom.jpg")

# Front is 509x338 -> crop x: (509-338)/2 = 85, y: 0, w: 338, h: 338
$rectF = New-Object System.Drawing.Rectangle(85, 0, 338, 338)
$cropF = New-Object System.Drawing.Bitmap(338, 338)
$gF = [System.Drawing.Graphics]::FromImage($cropF)
$gF.DrawImage($srcFront, (New-Object System.Drawing.Rectangle(0, 0, 338, 338)), $rectF, [System.Drawing.GraphicsUnit]::Pixel)
$gF.Dispose()
$cropF.Save("d:\Projects\kundan-portfolio\public\avatar\front_square.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)

# Bottom is 508x338 -> crop x: (508-338)/2 = 85, y: 0, w: 338, h: 338
$rectB = New-Object System.Drawing.Rectangle(85, 0, 338, 338)
$cropB = New-Object System.Drawing.Bitmap(338, 338)
$gB = [System.Drawing.Graphics]::FromImage($cropB)
$gB.DrawImage($srcBottom, (New-Object System.Drawing.Rectangle(0, 0, 338, 338)), $rectB, [System.Drawing.GraphicsUnit]::Pixel)
$gB.Dispose()
$cropB.Save("d:\Projects\kundan-portfolio\public\avatar\bottom_square.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)

$srcFront.Dispose()
$srcBottom.Dispose()
Write-Host "Created square crops!"

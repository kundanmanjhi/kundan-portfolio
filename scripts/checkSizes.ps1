Add-Type -AssemblyName System.Drawing

$names = @("front", "bottom", "left", "top", "right")
foreach ($n in $names) {
    $img = [System.Drawing.Bitmap]::FromFile("d:\Projects\kundan-portfolio\public\avatar\$n.jpg")
    Write-Host "$n size: $($img.Width) x $($img.Height)"
    $img.Dispose()
}

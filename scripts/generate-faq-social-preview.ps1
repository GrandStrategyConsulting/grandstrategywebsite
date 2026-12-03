param(
  [string]$ProjectRoot = (Split-Path $PSScriptRoot -Parent)
)

Add-Type -AssemblyName System.Drawing

$source = Join-Path $ProjectRoot 'public\og.png'
$destination = Join-Path $ProjectRoot 'public\social\frequently-asked-questions.png'
$sourceImage = [System.Drawing.Image]::FromFile($source)
$bitmap = New-Object System.Drawing.Bitmap(1200, 630, [System.Drawing.Imaging.PixelFormat]::Format32bppPArgb)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.DrawImage($sourceImage, 0, 0, 1200, 630)

$overlay = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(220, 5, 15, 31))
$graphics.FillRectangle($overlay, 0, 0, 1200, 630)
$accent = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(150, 36, 200, 242), 2)
$graphics.DrawLine($accent, 58, 525, 780, 525)
$graphics.DrawPolygon($accent, [System.Drawing.PointF[]]@(
  [System.Drawing.PointF]::new(915, 215),
  [System.Drawing.PointF]::new(1080, 215),
  [System.Drawing.PointF]::new(1145, 355),
  [System.Drawing.PointF]::new(980, 355)
))

$cyan = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 36, 200, 242))
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 250, 252))
$muted = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 177, 191, 216))
$eyebrow = New-Object System.Drawing.Font('Century Gothic', 18, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$headline = New-Object System.Drawing.Font('Century Gothic', 57, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$body = New-Object System.Drawing.Font('Century Gothic', 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$small = New-Object System.Drawing.Font('Century Gothic', 14, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

$graphics.DrawString('FREQUENTLY ASKED QUESTIONS', $eyebrow, $cyan, 58, 52)
$graphics.DrawString('Clear answers before you', $headline, $white, 56, 108)
$graphics.DrawString('decide what comes next.', $headline, $white, 56, 180)
$graphics.DrawString('AI readiness, workflow solutions, Microsoft Copilot training', $body, $white, 59, 292)
$graphics.DrawString('and MSCEIT® 2 emotional intelligence.', $body, $white, 59, 328)
$graphics.DrawString('Grand Strategy Consulting', $small, $muted, 59, 556)

$questionFont = New-Object System.Drawing.Font('Century Gothic', 112, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString('?', $questionFont, $cyan, 944, 95)

$bitmap.Save($destination, [System.Drawing.Imaging.ImageFormat]::Png)

$questionFont.Dispose(); $small.Dispose(); $body.Dispose(); $headline.Dispose(); $eyebrow.Dispose()
$muted.Dispose(); $white.Dispose(); $cyan.Dispose(); $accent.Dispose(); $overlay.Dispose()
$graphics.Dispose(); $bitmap.Dispose(); $sourceImage.Dispose()

Get-Item -LiteralPath $destination | Select-Object Name, Length, FullName

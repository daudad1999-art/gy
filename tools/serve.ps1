<#
  Servidor web estático mínimo para probar páginas del laboratorio sin instalar nada.
  Solo escucha en tu propio equipo (localhost).

  Uso (desde la carpeta del repo):
    powershell -ExecutionPolicy Bypass -File tools\serve.ps1
    powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 5500 -Root 08-portfolio\001-art-space\editorial

  Luego abre http://localhost:5500/ en el navegador. Ctrl+C para parar.
#>
param(
  [int]$Port = 5500,
  [string]$Root = "."
)

$rootPath = (Resolve-Path $Root).Path
$types = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"; ".json" = "application/json; charset=utf-8"
  ".svg" = "image/svg+xml"; ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"; ".glb" = "model/gltf-binary"; ".gltf" = "model/gltf+json"
  ".mp4" = "video/mp4"; ".webm" = "video/webm"; ".woff2" = "font/woff2"; ".ico" = "image/x-icon"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Sirviendo $rootPath en http://localhost:$Port/  (Ctrl+C para parar)"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($rel -eq "" -or $rel.EndsWith("/")) { $rel += "index.html" }
    $file = [System.IO.Path]::GetFullPath((Join-Path $rootPath $rel))

    # Seguridad: nunca servir archivos fuera de la carpeta raíz
    if (-not $file.StartsWith($rootPath, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $file -PathType Leaf)) {
      $ctx.Response.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes("404 - No encontrado")
    } else {
      $ext = [System.IO.Path]::GetExtension($file).ToLower()
      $ctx.Response.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" })
      $bytes = [System.IO.File]::ReadAllBytes($file)
    }
    try {
      $ctx.Response.Headers.Add("Cache-Control", "no-store")
      $ctx.Response.ContentLength64 = $bytes.Length
      # Las peticiones HEAD solo piden cabeceras: no se envía cuerpo
      if ($ctx.Request.HttpMethod -ne "HEAD") {
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      }
      Write-Host "$($ctx.Response.StatusCode) $($ctx.Request.HttpMethod) /$rel"
    } catch {
      # Un cliente que corta la conexión no debe tumbar el servidor
      Write-Host "Aviso: $($_.Exception.Message)"
    } finally {
      $ctx.Response.Close()
    }
  }
} finally {
  $listener.Stop()
}

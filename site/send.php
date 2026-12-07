<?php
// Hospital Celular · envío del formulario «Solicita tu cotización» (#cForm) por correo.
// Envía por SMTP (Zoho, smtp.zoho.com:587 STARTTLS) como info@hospitalcelular.net con PHPMailer.
// Credenciales y destinatarios: ../hc-mail.php (FUERA de public_html, chmod 600). Nunca en el repositorio.
//   <?php return ['user' => '...', 'pass' => '...', 'to' => ['a@x', 'b@y']];
// Protecciones: solo POST, honeypot (campo «website»), tiempo mínimo de llenado (campo «t»),
// validación de campos, límite por IP y verificación de Origin.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function responder(int $code, array $data): void {
  http_response_code($code);
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}
function limpiar(string $k, int $max): string {
  $v = isset($_POST[$k]) && is_string($_POST[$k]) ? $_POST[$k] : '';
  $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '');
  return mb_substr($v, 0, $max);
}
function linea(string $v): string { return trim(preg_replace('/[\r\n\t]+/', ' ', $v) ?? ''); }

$ERR_GEN = 'No pudimos enviar tu solicitud por correo. Por favor envíala por WhatsApp.';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  header('Allow: POST');
  responder(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

// Origin / Referer: solo desde el propio sitio (si el navegador lo manda).
$origen = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origen !== '' && !preg_match('#^https://(www\.)?hospitalcelular\.net(/|$)#i', $origen)) {
  responder(403, ['ok' => false, 'error' => 'Origen no permitido.']);
}

// Honeypot: si viene lleno, responder OK sin enviar (no dar pistas al bot).
if (limpiar('website', 200) !== '') responder(200, ['ok' => true]);

// Tiempo mínimo de llenado: 4 s desde que se mostró el formulario (y máximo 1 día).
$t = (int) limpiar('t', 20);
$ahoraMs = (int) floor(microtime(true) * 1000);
if ($t <= 0 || ($ahoraMs - $t) < 4000 || ($ahoraMs - $t) > 86400000) {
  responder(422, ['ok' => false, 'error' => 'Por favor revisa el formulario e inténtalo de nuevo.']);
}

$nombre   = linea(limpiar('nombre', 100));
$tel      = linea(limpiar('tel', 30));
$wa       = preg_replace('/\D/', '', limpiar('whatsapp', 20)) ?? '';
$wa       = preg_replace('/^(52|521)(?=\d{10}$)/', '', $wa) ?? '';
$correo   = linea(limpiar('correo', 120));
$marca    = linea(limpiar('marca', 60));
$modelo   = linea(limpiar('modelo', 80));
$mensaje  = limpiar('mensaje', 2000);
$pagina   = linea(limpiar('pagina', 200));

$faltan = [];
if (mb_strlen($nombre) < 2) $faltan[] = 'nombre';
if (strlen($wa) !== 10) $faltan[] = 'whatsapp';
if ($correo !== '' && !filter_var($correo, FILTER_VALIDATE_EMAIL)) $faltan[] = 'correo';
if ($marca === '') $faltan[] = 'marca';
if ($modelo === '') $faltan[] = 'modelo';
if (mb_strlen($mensaje) < 3) $faltan[] = 'mensaje';
if ($faltan) responder(422, ['ok' => false, 'error' => 'Revisa los campos obligatorios.', 'campos' => $faltan]);

// Límite: 5 envíos por hora por IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'cli';
$dirRl = sys_get_temp_dir() . '/hc-form-rl';
if (!is_dir($dirRl)) @mkdir($dirRl, 0700, true);
$fRl = $dirRl . '/' . hash('sha256', $ip) . '.json';
$marcas = [];
if (is_file($fRl)) $marcas = array_filter((array) json_decode((string) @file_get_contents($fRl), true), fn($x) => is_int($x) && $x > time() - 3600);
if (count($marcas) >= 5) responder(429, ['ok' => false, 'error' => 'Recibimos varias solicitudes seguidas. Por favor escríbenos por WhatsApp.']);

$cfgFile = dirname(__DIR__) . '/hc-mail.php';
$cfg = is_file($cfgFile) ? (include $cfgFile) : null;
if (!is_array($cfg) || empty($cfg['user']) || empty($cfg['pass'])) {
  error_log('hc send.php: falta configuración de correo');
  responder(500, ['ok' => false, 'error' => $ERR_GEN]);
}
$para = array_values(array_filter((array) ($cfg['to'] ?? ['info@hospitalcelular.net']), fn($x) => filter_var($x, FILTER_VALIDATE_EMAIL)));

require __DIR__ . '/lib/phpmailer/Exception.php';
require __DIR__ . '/lib/phpmailer/PHPMailer.php';
require __DIR__ . '/lib/phpmailer/SMTP.php';

$fecha = (new DateTime('now', new DateTimeZone('America/Monterrey')))->format('d/m/Y H:i');
$cuerpo = "Nueva solicitud de cotización desde hospitalcelular.net\n\n"
  . "Nombre: $nombre\n"
  . ($tel !== '' ? "Teléfono de contacto: $tel\n" : '')
  . "WhatsApp: $wa (https://wa.me/52$wa)\n"
  . ($correo !== '' ? "Correo: $correo\n" : '')
  . "Marca: $marca\nModelo: $modelo\n\n"
  . "Falla:\n$mensaje\n\n"
  . "---\nEnviado desde el formulario de " . ($pagina !== '' ? $pagina : 'contacto') . " · $fecha (hora de Monterrey)\n";

try {
  $m = new PHPMailer\PHPMailer\PHPMailer(true);
  $m->isSMTP();
  $m->Host = $cfg['host'] ?? 'smtp.zoho.com';
  $m->Port = (int) ($cfg['port'] ?? 587);
  $m->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
  $m->SMTPAuth = true;
  $m->Username = $cfg['user'];
  $m->Password = $cfg['pass'];
  $m->Timeout = 20;
  $m->CharSet = 'UTF-8';
  $m->setFrom($cfg['user'], 'Hospital Celular');
  $m->Sender = $cfg['user'];
  foreach ($para as $dst) $m->addAddress($dst);
  if ($correo !== '') $m->addReplyTo($correo, $nombre);
  $m->Subject = 'Nueva cotización · ' . $marca . ' ' . $modelo;
  $m->Body = $cuerpo;
  $m->isHTML(false);
  $m->send();
} catch (Throwable $e) {
  error_log('hc send.php: fallo SMTP: ' . (isset($m) ? $m->ErrorInfo : $e->getMessage()));
  responder(502, ['ok' => false, 'error' => $ERR_GEN]);
}

$marcas[] = time();
@file_put_contents($fRl, json_encode(array_values($marcas)), LOCK_EX);
responder(200, ['ok' => true, 'mensaje' => 'Pronto nos pondremos en contacto']);

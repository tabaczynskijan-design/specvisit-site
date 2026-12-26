<?php
// SpecVisit enquiry form. Receives JSON from site.js and e-mails it to Jan.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$TO = base64_decode('dGFiYWN6eW5za2lqYW5AZ21haWwuY29t'); // recipient, encoded against address harvesters
$FROM = 'contact@specvisit.com';
function out($code, $ok) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, false);
$host = parse_url($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '', PHP_URL_HOST);
if ($host && !preg_match('/(^|\.)specvisit\.com$/', $host)) out(403, false);
$raw = file_get_contents('php://input', false, null, 0, 20000);
$d = json_decode($raw, true);
if (!is_array($d)) $d = $_POST;
if (!empty($d['website'])) out(200, true); // honeypot: bots fill it, people do not see it
$clean = function ($k, $n = 300) use ($d) { return trim(mb_substr(str_replace(["\r", "\0"], '', (string)($d[$k] ?? '')), 0, $n)); };
$email = $clean('email', 200);
$msg = $clean('message', 4000);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $msg === '') out(400, false);
// at most 5 enquiries per IP per hour
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$f = sys_get_temp_dir() . '/sv_' . md5($ip);
$t = array_filter(@json_decode(@file_get_contents($f), true) ?: [], fn($x) => $x > time() - 3600);
if (count($t) >= 5) out(429, false);
$t[] = time(); @file_put_contents($f, json_encode(array_values($t)));
$lang = $clean('language', 5);
$rows = ['E-mail' => $email, 'Firma' => $clean('company'), 'Usługa' => $clean('service'), 'Miejsce' => $clean('town'), 'Termin' => $clean('date', 20), 'Język strony' => $lang, 'Wysłano ze strony' => $clean('page', 160)];
$body = '';
foreach ($rows as $k => $v) if ($v !== '') $body .= "$k: $v\n";
$body .= "\n" . $msg . "\n\n--\nWysłane z formularza na specvisit.com, " . date('Y-m-d H:i') . "\n";
$subject = 'Zapytanie SpecVisit: ' . ($rows['Usługa'] ?: 'inspekcja') . ($rows['Miejsce'] ? ', ' . $rows['Miejsce'] : '');
$headers = "From: SpecVisit <$FROM>\r\nReply-To: $email\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$ok = mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $FROM);
out($ok ? 200 : 500, $ok);

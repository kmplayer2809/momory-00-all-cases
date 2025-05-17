<?php
declare(strict_types=1);

/** Trang thanh toán: hiện mã QR của đơn và nút thanh toán. Chuỗi hiển thị lấy từ lang/vi.json. */
$lang = json_decode((string) file_get_contents(__DIR__ . '/lang/vi.json'), true) ?: [];
$t = static fn (string $key): string => htmlspecialchars((string) ($lang[$key] ?? $key), ENT_QUOTES);

$title = $t('page_title');
$alt = $t('qr_alt');
$hint = $t('scan_hint');
$button = $t('pay_button');
$qr = rawurlencode((string) ($_GET['qr'] ?? ''));

header('Content-Type: text/html; charset=utf-8');
echo <<<HTML
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>{$title}</title>
</head>
<body>
  <h1>{$title}</h1>
  <img src="/qr.png?data={$qr}" alt="{$alt}">
  <p>{$hint}</p>
  <button type="submit">{$button}</button>
</body>
</html>
HTML;


// == ghi chú thay đổi ==
// - Đặt charset utf-8
// - Escape chuỗi hiển thị trên trang thanh toán
// - Thêm alt cho ảnh QR
// - Thêm alt cho ảnh QR
// - Thêm alt cho ảnh QR

<?php
declare(strict_types=1);

namespace WalletDemo\Qr;

use RuntimeException;

/** Đọc giới hạn QR từ qr/limits.env (KEY=VALUE, dòng bắt đầu bằng # là ghi chú). */
final class Config
{
    /** @var array<string, string> */
    private array $values = [];

    public function __construct(string $path = __DIR__ . '/limits.env')
    {
        foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
                continue;
            }
            [$key, $value] = explode('=', $line, 2);
            $this->values[trim($key)] = trim($value);
        }
    }

    public function int(string $key): int
    {
        if (!isset($this->values[$key])) {
            throw new RuntimeException("Thiếu cấu hình {$key} trong limits.env");
        }
        return (int) $this->values[$key];
    }

    public function string(string $key): string
    {
        return $this->values[$key] ?? '';
    }
}


// == ghi chú thay đổi ==
// - Đọc limits.env bỏ qua dòng trống

<?php
declare(strict_types=1);

namespace WalletDemo\Qr;

use InvalidArgumentException;

/** Kiểm tra chuỗi QR khi khách quét: đúng chữ ký, đúng tiền tố của ví. */
final class Validator
{
    public function __construct(private Config $config, private string $secret)
    {
    }

    /** @return array{merchant_id: string, order_id: string, amount_vnd: int} */
    public function check(string $payload, ?int $now = null): array
    {
        $parts = explode('|', $payload);
        $sig = (string) array_pop($parts);
        $expected = substr(hash_hmac('sha256', implode('|', $parts), $this->secret), 0, 16);
        if (!hash_equals($expected, $sig)) {
            throw new InvalidArgumentException('QR sai chữ ký');
        }
        [$prefix, $merchantId, $orderId, $amount, $expiresAt] = $parts + [null, null, null, null, 0];
        if ((int) $expiresAt < ($now ?? time())) {
            throw new InvalidArgumentException('QR đã hết hạn');
        }
        if ($prefix !== $this->config->string('QR_PREFIX')) {
            throw new InvalidArgumentException('QR không phải của ví');
        }

        if ((int) $amount > $this->config->int('QR_PER_TXN_MAX_VND')) {
            throw new InvalidArgumentException('QR vượt hạn mức một giao dịch');
        }

        return ['merchant_id' => (string) $merchantId, 'order_id' => (string) $orderId, 'amount_vnd' => (int) $amount];
    }
}


// == ghi chú thay đổi ==
// - Thêm kiểu trả về cho Generator
// - Báo lỗi rõ hơn khi thiếu cấu hình QR
// - Đọc limits.env bỏ qua dòng trống
// - Dùng hash_equals khi so chữ ký

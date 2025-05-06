<?php
declare(strict_types=1);

namespace WalletDemo\Qr;

/** Sinh chuỗi QR thanh toán cho một đơn hàng của merchant, ký HMAC để không sửa được số tiền. */
final class Generator
{
    public function __construct(private Config $config, private string $secret)
    {
    }

    /** @return array{payload: string, expires_at: int} */
    public function forOrder(string $merchantId, string $orderId, int $amountVnd, ?int $now = null): array
    {
        $now ??= time();
        $expiresAt = $now + $this->config->int('QR_EXPIRE_SECONDS');
        $body = implode('|', [$this->config->string('QR_PREFIX'), $merchantId, $orderId, $amountVnd, $expiresAt]);
        $sig = substr(hash_hmac('sha256', $body, $this->secret), 0, 16);

        return ['payload' => "{$body}|{$sig}", 'expires_at' => $expiresAt];
    }
}


// == ghi chú thay đổi ==
// - Thêm kiểu trả về cho Generator
// - Báo lỗi rõ hơn khi thiếu cấu hình QR
// - Đọc limits.env bỏ qua dòng trống
// - Dùng hash_equals khi so chữ ký
// - Sửa thứ tự trường trong chuỗi QR

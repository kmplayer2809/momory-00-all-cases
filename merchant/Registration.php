<?php
declare(strict_types=1);

namespace WalletDemo\Merchant;

use InvalidArgumentException;

/** Đăng ký merchant mới: kiểm tra hồ sơ tối thiểu trước khi cho sinh QR. */
final class Registration
{
    private const REQUIRED = ['business_name', 'tax_code', 'bank_account', 'contact_email'];

    /** @param array<string, string> $form */
    public function register(array $form): Merchant
    {
        foreach (self::REQUIRED as $field) {
            if (trim($form[$field] ?? '') === '') {
                throw new InvalidArgumentException("Thiếu thông tin: {$field}");
            }
        }
        if (!preg_match('/^[0-9]{10}([0-9]{3})?$/', $form['tax_code'])) {
            throw new InvalidArgumentException('Mã số thuế phải có 10 hoặc 13 chữ số');
        }
        if (!filter_var($form['contact_email'], FILTER_VALIDATE_EMAIL)) {
            throw new InvalidArgumentException('Email liên hệ không hợp lệ');
        }

        return new Merchant('M' . substr(hash('sha1', $form['tax_code']), 0, 8), trim($form['business_name']));
    }
}


// == ghi chú thay đổi ==
// - Kiểm tra email liên hệ khi đăng ký
// - Chuẩn hoá tên doanh nghiệp
// - Sửa mã merchant sinh từ mã số thuế
// - Sửa mã merchant sinh từ mã số thuế

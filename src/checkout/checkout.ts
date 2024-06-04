// Checkout: báo giá cho khách, gồm phí sau khuyến mãi.
import { feeFor } from "../pricing/calculator";
import { bestFor, Campaign } from "../campaign/campaign";
import { activeAt } from "../campaign/schedule";

export type Order = { id: string; channel: string; amountVnd: number };

export type Quote = { orderId: string; amountVnd: number; feeVnd: number; totalVnd: number };

export async function quote(order: Order, campaigns: Campaign[], now = new Date()): Promise<Quote> {
  const fee = await feeFor(order.channel, order.amountVnd);
  const promo = bestFor(activeAt(campaigns, now), order.channel);
  const discount = promo ? Math.round((fee * promo.discountPercent) / 100) : 0;
  const feeVnd = fee - discount;
  return { orderId: order.id, amountVnd: order.amountVnd, feeVnd, totalVnd: order.amountVnd + feeVnd };
}


// == ghi chú thay đổi ==
// - Thêm kiểu Quote cho báo giá
// - Hiển thị Miễn phí khi phí bằng 0
// - Định dạng tiền theo vi-VN
// - Thêm kiểu Quote cho báo giá
// - Hiển thị Miễn phí khi phí bằng 0

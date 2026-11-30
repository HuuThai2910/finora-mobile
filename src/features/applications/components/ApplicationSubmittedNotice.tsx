import { InfoNote } from '@/components/ui';

/** Xác nhận bền vững trên màn chi tiết, không phụ thuộc hộp thoại native của thiết bị. */
export default function ApplicationSubmittedNotice() {
  return (
    <InfoNote tone="success">
      Đã nộp hồ sơ thành công. Hệ thống đang kiểm tra điều kiện và đánh giá hồ sơ.
    </InfoNote>
  );
}

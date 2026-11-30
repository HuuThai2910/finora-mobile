import type { NavigatorScreenParams } from '@react-navigation/native';

/**
 * Bản đồ màn hình. Bốn tab lấy đúng theo hàm `TABBAR` của mockup, và mỗi màn
 * được xếp vào tab mà mockup gán cho nó qua tham số `TABBAR(n)`.
 */

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  /**
   * Xác thực email sau khi khai thông tin đăng ký. Chỉ truyền định danh phiên
   * đăng ký: `email` để gọi API, `maskedEmail` để hiển thị.
   */
  RegisterOtp: { email: string; maskedEmail: string; expiresInSeconds: number };
  ForgotPassword: undefined;
  /** Nhập mã OTP đặt lại mật khẩu. Chỉ truyền `email` đã yêu cầu mã. */
  ResetOtp: { email: string };
  /**
   * Đặt mật khẩu mới. Nhận `otp` từ màn nhập mã vì backend không có endpoint
   * verify riêng — mã chỉ được xác thực thật khi gửi kèm mật khẩu mới.
   */
  ResetPassword: { email: string; otp: string };
};

export type HomeStackParamList = {
  Home: undefined;
  Notifications: undefined;
};

export type MarketStackParamList = {
  Market: undefined;
  LoanDetail: { loanId: string };
  /** Hồ sơ người vay của một khoản vay trên sàn, theo mã hồ sơ vay của Loan. */
  BorrowerProfile: { applicationNumber: string };
  Products: undefined;
  ProductDetail: { productId: number };
  Schedule: { productId: number; amount: number; termMonths: number; expectedDisbursementDate: string };
  VentoPackages: undefined;
  PackageDetail: { code: string };
  ApplyForm: { productId: number; amount: number; termMonths: number; expectedDisbursementDate: string };
};

export type WalletStackParamList = {
  WalletHistory: undefined;
  TopUp: undefined;
  Withdraw: undefined;
  /** Lịch sử lệnh rút tiền về ngân hàng (R4). */
  WithdrawalHistory: undefined;
  /** Trạng thái một lệnh rút; màn tự đọc lại lệnh theo mã và theo dõi tới khi có kết quả cuối. */
  WithdrawalDetail: { withdrawalId: string };
  PayInstallment: undefined;
  Portfolio: undefined;
  InvestorContracts: undefined;
  InvestContract: { contractNumber?: string } | undefined;
  RescheduleConsents: undefined;
  /** Chợ Notes: danh sách khoản vay còn Note lưu hành, mỗi khoản một sổ lệnh Ask/Bid. */
  SecondaryMarket: undefined;
  /** Sổ lệnh của một đợt gọi vốn; `listingId` là mã đợt, không phải mã khoản vay. */
  OrderBook: { listingId: number };
  /** Đặt lệnh; `price` có khi người dùng chạm một mức giá trên thang (% dư nợ). */
  PlaceBookOrder: { listingId: number; side: 'BID' | 'ASK'; price?: number };
  /** Lệnh của tôi trên mọi sổ. */
  MyBookOrders: undefined;
  /** Tài khoản ngân hàng đã liên kết nhận tiền rút (BL-001). */
  BankAccounts: undefined;
  /** Thêm tài khoản: tra cứu chủ tài khoản, PIN, OTP của ngân hàng. */
  LinkBankAccount: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  /** Toàn bộ thông tin `GET /users/me` của tài khoản đang đăng nhập, chỉ đọc. */
  AccountInfo: undefined;
  /** Các thiết bị đã đăng nhập vào tài khoản, đăng xuất từ xa thiết bị khác (LOGIN-DEVICE-001). */
  LoginDevices: undefined;
  /** Tài khoản ngân hàng đã liên kết nhận tiền rút (BL-001). */
  BankAccounts: undefined;
  /** Thêm tài khoản: tra cứu chủ tài khoản, PIN, OTP của ngân hàng. */
  LinkBankAccount: undefined;
  /**
   * eKYC là chức năng tuỳ chọn mở từ tab Hồ sơ, không ép sau đăng nhập. Luôn vào qua màn
   * điều khoản; đã đồng ý đúng phiên bản hiện hành thì màn này tự chuyển sang chụp thẻ.
   */
  EkycConsent: undefined;
  /**
   * Chụp một mặt CCCD; mặc định mặt trước. Đăng ký kèm `getId` theo `side` nên mỗi mặt là
   * một màn riêng trong stack; ảnh đi qua EkycSession chứ không qua params.
   */
  EkycCapture: { side?: 'front' | 'back' } | undefined;
  /** Kiểm tra khuôn mặt (liveness) bằng video camera trước theo thử thách của server. */
  EkycLiveness: undefined;
  /**
   * Soát bản nháp (nhãn nguồn từng trường) và xác nhận, hoặc kết quả cuối của luồng. `pending`: mở từ tab Hồ sơ
   * khi hồ sơ đang chờ duyệt (xem trạng thái, rút lại hồ sơ).
   */
  EkycResult: { pending?: boolean } | undefined;
  MyApplications: undefined;
  ApplicationDetail: { applicationNumber: string; justSubmitted?: boolean };
  /** Hợp đồng đã ký: của người vay, hoặc phần vốn đã ký của nhà đầu tư (theo vai trò). */
  MyContracts: undefined;
  ContractDetail: { contractNumber: string };
  /** Chi tiết hợp đồng đầu tư khi mở từ "Hợp đồng" của tab Hồ sơ (cùng màn với Ví → Hợp đồng đầu tư). */
  InvestContract: { contractNumber?: string } | undefined;
  /**
   * Lịch trả nợ đầy đủ tách khỏi màn chi tiết vì có thể tới 60 kỳ.
   * Chỉ truyền định danh; màn tự đọc lại từ cache RTK Query thay vì
   * nhận cả mảng kỳ trả qua params.
   */
  RepaymentSchedule: { source: 'application' | 'contract'; number: string };
  LoanServicingList: undefined;
  LoanServicingDetail: { loanNumber: string };
  ServicingSchedule: { loanNumber: string };
  LoanPayment: { loanNumber: string };
  PartialPrepayment: { loanNumber: string };
  EarlySettlement: { loanNumber: string };
  RescheduleLoan: { loanNumber: string };
  /** Thông báo đẩy của thiết bị và một công tắc push chung (finora-notification R7). */
  /** Điều khoản sử dụng FINORA, nội dung tĩnh trong app. */
  Terms: undefined;
};

export type TabParamList = {
  'Trang chủ': NavigatorScreenParams<HomeStackParamList>;
  Sàn: NavigatorScreenParams<MarketStackParamList>;
  Ví: NavigatorScreenParams<WalletStackParamList>;
  'Hồ sơ': NavigatorScreenParams<ProfileStackParamList>;
};

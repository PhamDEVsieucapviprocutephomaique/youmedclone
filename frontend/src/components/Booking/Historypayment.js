import "../../styles/booking/Historypayment.scss";

const Historypayment = () => {
  return (
    <div className="payment-history">
      <h1 className="history-title">Lịch sử thanh toán</h1>

      <div className="table-header">
        <span className="header-item">Mã giao dịch</span>
        <span className="header-item">Tên dịch vụ</span>
        <span className="header-item">Tên bệnh nhân</span>
        <span className="header-item">Số tiền</span>
      </div>

      <div className="empty-state">
        <div className="divider"></div>
        <p className="empty-message">Chưa có thông tin thanh toán</p>
      </div>
    </div>
  );
};
export default Historypayment;

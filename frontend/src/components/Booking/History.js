import "../../styles/booking/Account.scss";

const History = () => {
  return (
    <div className="appointment-schedule">
      <h1 className="schedule-title">Lịch khám</h1>

      <div className="table-header">
        <span className="header-item">Mã giao dịch</span>
        <span className="header-item">Tên dịch vụ</span>
        <span className="header-item">Tên bệnh nhân</span>
      </div>

      <div className="empty-state">
        <p className="empty-message">Lịch khám của bạn trống !</p>
      </div>
    </div>
  );
};
export default History;

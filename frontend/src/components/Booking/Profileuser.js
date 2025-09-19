import { useState } from "react";
import "../../styles/booking/Profileuser.scss";

const Profileuser = () => {
  const [choose, setchoose] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "phamminhduc",
    phone: "0865713395",
    dob: "02/05/2024",
    gender: "Nam",
    province: "",
    district: "",
    ward: "",
    address: "",
    idNumber: "",
    ethnicity: "Kinh",
    job: "",
    insuranceId: "",
    email: "",
  });
  const handelclick = () => {
    setchoose(!choose);
  };
  // thay doi du lieu
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Xử lý submit form ở đây
    console.log("Form submitted:", formData);
  };

  return (
    <>
      {!choose ? (
        <div className="patient-profile">
          <div className="profile-header">
            <div className="avatar">PH</div>
            <div className="patient-id">
              <div className="username">PHAMMINHDUC</div>
              <div className="patient-code">Mã BN: YMP241789873</div>
            </div>
          </div>

          <div className="profile-notice">
            Hoàn thiện thông tin để đặt khám và quản lý hồ sơ y tế được tốt hơn.
          </div>

          <div className="profile-sections">
            <div className="profile-section">
              <h3 className="section-title">Thông tin cơ bản</h3>
              <div className="info-grid">
                <div className="info-label">Họ và tên</div>
                <div className="info-value">phamminhduc</div>

                <div className="info-label">Điện thoại</div>
                <div className="info-value">0865713395</div>

                <div className="info-label">Ngày sinh</div>
                <div className="info-value">02/05/2024</div>

                <div className="info-label">Giới tính</div>
                <div className="info-value">Nam</div>

                <div className="info-label">Địa chỉ</div>
                <div className="info-value">-</div>
              </div>
            </div>

            <div className="profile-section">
              <h3 className="section-title">Thông tin bổ sung</h3>
              <div className="info-grid">
                <div className="info-label">Mã BHYT</div>
                <div className="info-value">-</div>

                <div className="info-label">Số CMND/CCCD</div>
                <div className="info-value">-</div>

                <div className="info-label">Dân tộc</div>
                <div className="info-value">Kinh</div>

                <div className="info-label">Nghề nghiệp</div>
                <div className="info-value">-</div>

                <div className="info-label">Email</div>
                <div className="info-value">-</div>
              </div>
            </div>
          </div>

          <button className="edit-button" onClick={() => handelclick()}>
            Thay đổi thông tin
          </button>
        </div>
      ) : (
        //
        <div className="edit-profile">
          <h1 className="edit-title">Điều chỉnh thông tin</h1>

          <form onSubmit={handleSubmit}>
            {/* Thông tin cơ bản */}
            <div className="form-group">
              <label>Họ và tên *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Số điện thoại *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Ngày sinh *</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Giới tính *</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Nam"
                    checked={formData.gender === "Nam"}
                    onChange={handleChange}
                  />
                  Nam
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Nữ"
                    checked={formData.gender === "Nữ"}
                    onChange={handleChange}
                  />
                  Nữ
                </label>
              </div>
            </div>

            {/* Địa chỉ */}
            <div className="address-section">
              <h2>Tỉnh / Thành phố</h2>
              <div className="address-grid">
                <div className="form-group">
                  <select
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                  >
                    <option value="">Chọn Tỉnh / Thành phố</option>
                    {/* Các option tỉnh/thành sẽ được thêm ở đây */}
                  </select>
                </div>

                <div className="form-group">
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                  >
                    <option value="">Chọn Quận / Huyện</option>
                    {/* Các option quận/huyện sẽ được thêm ở đây */}
                  </select>
                </div>

                <div className="form-group">
                  <select
                    name="ward"
                    value={formData.ward}
                    onChange={handleChange}
                  >
                    <option value="">Chọn Phường / Xã</option>
                    {/* Các option phường/xã sẽ được thêm ở đây */}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Địa chỉ cụ thể</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Số nhà, tên đường"
                />
              </div>
            </div>

            {/* CMND và Dân tộc */}
            <div className="form-row">
              <div className="form-group">
                <label>Số CMND/CCCD</label>
                <input
                  type="text"
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleChange}
                  placeholder="Số CMND hoặc CCCD"
                />
              </div>

              <div className="form-group">
                <label>Dân tộc</label>
                <input
                  type="text"
                  name="ethnicity"
                  value={formData.ethnicity}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Nghề nghiệp */}
            <div className="form-group">
              <label>Nghề nghiệp</label>
              <select name="job" value={formData.job} onChange={handleChange}>
                <option value="">Chọn nghề nghiệp</option>
                {/* Các option nghề nghiệp sẽ được thêm ở đây */}
              </select>
            </div>

            {/* BHYT */}
            <div className="form-group">
              <label>Mã thẻ BHYT</label>
              <input
                type="text"
                name="insuranceId"
                value={formData.insuranceId}
                onChange={handleChange}
                placeholder="Mã số trên thẻ Bảo hiểm y tế"
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Địa chỉ email của bạn"
              />
            </div>

            {/* Nút hành động */}
            <div className="action-buttons">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => handelclick()}
              >
                Hủy
              </button>
              <button
                type="submit"
                className="submit-btn"
                onClick={() => handelclick()}
              >
                Cập nhật
              </button>
            </div>
          </form>
        </div>
        //
      )}
    </>
  );
};
export default Profileuser;

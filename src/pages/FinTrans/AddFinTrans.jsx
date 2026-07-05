import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const AddFinTrans = () => {
  const { contract_id } = useParams();

  const [formData, setFormData] = useState({
    contract_id: contract_id || "",
    property_code: "",
    tenant_id: "",
    tenant_name: "",
    tenant_email: "",
    tenant_mobile: "",
    tenant_nationality: "",
    receipt_payment: "Receipt",
    receipt_payment_reason: "",
    mode_of_payment: "",
    tr_date: new Date().toISOString().split("T")[0],
    tr_amount: "",
    reference_number: "",
    cheque_date: "",
    bank_name: "",
    bank_city: "",
    ifsc_code: "",
    cheque_status: "",
    remarks: "",
    created_by: "admin",
    creation_date: new Date().toISOString().split("T")[0],
  });

  const [loading, setLoading] = useState(true);

  // ✅ Fetch contract details by contract_id
  useEffect(() => {
    const fetchContract = async () => {
      try {
        const res = await fetch(`http://localhost:5000/get_contract/${contract_id}`);
        const result = await res.json();

        if (result.success && result.contract) {
          const c = result.contract;
          setFormData((prev) => ({
            ...prev,
             // Numeric values (used for backend)
            contract_id: c.contract_id,
            property_id: c.property_id,
            tenant_id: c.tenant_id,
            // Display values (used in UI)
            contract_code: "CCN" + String(c.contract_id).padStart(5, "0"),
            property_code: "PPC" + String(c.property_id).padStart(5, "0"),
            tenant_code: "TTN" + String(c.tenant_id).padStart(5, "0"),
            tenant_name: c.tenant_name,
            tenant_email: c.tenant_email || "",
            tenant_mobile: c.tenant_mobile || "",
            tenant_nationality: c.tenant_nationality || "",
          }));
        } else {
          alert("Contract not found!");
          window.location.href = "http://localhost:3000/contractmaster/AddContract";
        }
      } catch (err) {
        console.error("Error fetching contract:", err);
        alert("Error fetching contract details!");
      } finally {
        setLoading(false);
      }
    };

    if (contract_id) fetchContract();
  }, [contract_id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle form submit
const handleSubmit = async (e) => {
  e.preventDefault();

  // ✅ Convert empty strings to null for optional fields
  const cleanedData = Object.fromEntries(
    Object.entries(formData).map(([key, value]) => [key, value === "" ? null : value])
  );

  try {
    const res = await fetch("http://localhost:5000/add_fintrans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanedData),
    });

    const result = await res.json();

    if (result.success) {
      alert("✅ Financial Transaction saved successfully!");
      window.location.href = "http://localhost:3000/contractmaster/AddContract";
    } else {
      alert("❌ " + (result.message || "Failed to save transaction"));
    }
  } catch (err) {
    console.error("Error submitting FinTrans:", err);
    alert("Error saving transaction!");
  }
};

  if (loading) return <p>Loading...</p>;

  const paymentModes = ["Cash", "Cheque", "Online"];
  const reasons = ["Rent", "Rent Deposit", "Maintenance", "Electrical bill", "Water Bill", "Others"];
  const chequeStatuses = ["Cleared", "Bounced"];
  const labelStyle = {display: "block", fontWeight: "600", marginBottom: "6px", color: "#333",};

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom:"15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  const readOnlyStyle = {
    ...inputStyle,
    background: "#f5f5f5",
  };
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2 style={{ textAlign: "center", background: "#34495e", color: "white", padding: "15px 0" }}>
        Add Financial Transaction
      </h2>

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(280px, 1fr))",
            columnGap: "25px",
            rowGap: "18px",
            marginTop: "25px",
            alignItems: "start",
            
          }}
        >
          <div>
          <label>Contract ID</label>
          <input
            type="text"
            value={formData.contract_code}
            readOnly
            style={{ background: "#f0f0f0" }}
          />
          </div>

          <div>
            <label>Property Code</label>
            <input
              type="text"
              value={formData.property_code}
              readOnly
              style={{ background: "#f0f0f0" }}
            />
          </div>

          <div>
            <label>Tenant ID</label>
            <input
              type="text"
              value={formData.tenant_code}
              readOnly
              style={{ background: "#f0f0f0" }}
            />
          </div>

          <div>
            <label>Tenant Name</label>
            <input type="text" name="tenant_name" value={formData.tenant_name} readOnly style={{ background: "#f0f0f0" }} />
          </div>
          <div>
            <label>Tenant Email</label>
            <input
              type="text"
              value={formData.tenant_email}
              readOnly
              style={{ background: "#f0f0f0" }}
            />
          </div>

          <div>
            <label>Tenant Mobile</label>
            <input
              type="text"
              value={formData.tenant_mobile}
              readOnly
              style={{ background: "#f0f0f0" }}
            />
          </div>

          <div>
            <label>Tenant Nationality</label>
            <input
              type="text"
              value={formData.tenant_nationality}
              readOnly
              style={{ background: "#f0f0f0" }}
            />
          </div>

          <div>
            <label>Receipt / Payment</label>
            <select name="receipt_payment" value={formData.receipt_payment} onChange={handleChange}>
              <option value="Receipt">Receipt</option>
              <option value="Payment">Payment</option>
            </select>
          </div>

          <div>
            <label>Reason</label>
            <select name="receipt_payment_reason" value={formData.receipt_payment_reason} onChange={handleChange}>
              <option value="">Select</option>
              {reasons.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Mode of Payment</label>
            <select name="mode_of_payment" value={formData.mode_of_payment} onChange={handleChange}>
              <option value="">Select</option>
              {paymentModes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Transaction Date</label>
            <input type="date" name="tr_date" value={formData.tr_date} onChange={handleChange} />
          </div>

          <div>
            <label>Transaction Amount</label>
            <input type="number" name="tr_amount" value={formData.tr_amount} onChange={handleChange} placeholder="Enter amount" />
          </div>

          {formData.mode_of_payment === "Online" && (
            <div>
              <label>Reference Number</label>
              <input type="text" name="reference_number" value={formData.reference_number} onChange={handleChange} />
            </div>
          )}

          {formData.mode_of_payment === "Cheque" && (
            <>
              <div>
                <label>Cheque Date</label>
                <input type="date" name="cheque_date" value={formData.cheque_date} onChange={handleChange} />
              </div>
              <div>
                <label>Bank Name</label>
                <input type="text" name="bank_name" value={formData.bank_name} onChange={handleChange} />
              </div>
              <div>
                <label>Bank City</label>
                <input type="text" name="bank_city" value={formData.bank_city} onChange={handleChange} />
              </div>
              <div>
                <label>IFSC Code</label>
                <input type="text" name="ifsc_code" value={formData.ifsc_code} onChange={handleChange} />
              </div>
              <div>
                <label>Cheque Status</label>
                <select name="cheque_status" value={formData.cheque_status} onChange={handleChange}>
                  <option value="">Select</option>
                  {chequeStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>
        <div style={{ marginTop: "20px" }}>
          <label>Remarks</label>

          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            placeholder="Enter any additional remarks"
            rows="4"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <a
            href="http://localhost:3000/contractmaster/AddContract"
            style={{
              width: 200,
              padding: "10px 20px",
              backgroundColor: "#555",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none",
              marginRight: "20px",
              display: "inline-block",
            }}
          >
            ← Back to Contract
          </a>
          <button
            type="submit"
            style={{
              width: 200,
              padding: "10px 20px",
              backgroundColor: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Save Transaction →
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFinTrans;

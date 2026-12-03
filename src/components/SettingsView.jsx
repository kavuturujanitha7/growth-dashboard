import { useState } from "react";

function SettingsView() {
  const [storeName, setStoreName] = useState("Growth Ecommerce Store Global");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="card settings">
      <h2 className="section-title">Settings</h2>
      <label className="settings__field">
        Store name
        <input type="text" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
      </label>
      <label className="settings__check">
        <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} />
        Email alerts for new orders
      </label>
      <button type="button" className="btn" onClick={handleSave}>Save changes</button>
      {saved && <p className="settings__saved">Saved ✔</p>}
    </div>
  );
}

export default SettingsView;

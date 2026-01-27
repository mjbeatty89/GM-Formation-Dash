import React, { useState } from 'react';
import Modal from './Modal';

const Agenda = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "Sensor Calibration",
      status: "Critical",
      time: "09:00 AM",
      location: "Sector 4",
      type: "danger"
    },
    {
      id: 2,
      title: "Slurry Mix Analysis",
      status: "Normal",
      time: "11:30 AM",
      location: "Lab B",
      type: "primary"
    },
    {
      id: 3,
      title: "Equipment Maint.",
      status: "High",
      time: "02:00 PM",
      location: "Unit 22",
      type: "warning"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    time: '',
    location: '',
    status: 'Normal',
    type: 'primary'
  });

  const getTypeStyles = (type) => {
    switch (type) {
      case 'danger':
        return {
          bar: 'bg-accent-danger shadow-[0_0_8px_rgba(239,68,68,0.5)]',
          badgeText: 'text-accent-danger',
          badgeBg: 'bg-accent-danger/10 border-accent-danger/20',
          hoverBorder: 'hover:border-accent-danger/40'
        };
      case 'warning':
        return {
          bar: 'bg-accent-warning',
          badgeText: 'text-accent-warning',
          badgeBg: 'bg-accent-warning/10 border-accent-warning/20',
          hoverBorder: 'hover:border-accent-warning/40'
        };
      case 'primary':
      default:
        return {
          bar: 'bg-primary',
          badgeText: 'text-primary',
          badgeBg: 'bg-primary/10 border-primary/20',
          hoverBorder: 'hover:border-primary/40'
        };
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.time) return;

    const newItem = {
      id: Date.now(),
      ...formData
    };

    setItems([...items, newItem]);
    setIsModalOpen(false);
    setFormData({
      title: '',
      time: '',
      location: '',
      status: 'Normal',
      type: 'primary'
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-white text-lg font-bold">Today's Agenda</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center size-6 rounded text-[#92a4c9] hover:bg-[#2a3449] hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
          </button>
        </div>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl p-4 shadow-lg shadow-black/20 flex flex-col gap-3">
        {items.map((item) => {
          const styles = getTypeStyles(item.type);
          return (
            <div key={item.id} className={`group relative flex items-start gap-3 p-3 rounded-lg bg-[#111722]/60 border border-[#2a3449] ${styles.hoverBorder} hover:bg-[#111722] transition-all cursor-pointer`}>
              <div className={`absolute left-0 top-3 bottom-3 w-0.5 ${styles.bar} rounded-r`}></div>
              <div className="pl-2 flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm font-bold truncate">{item.title}</span>
                  <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${styles.badgeBg} ${styles.badgeText}`}>{item.status}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#92a4c9] text-xs flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> {item.time}
                  </span>
                  <span className="text-[#586580] text-[10px]">{item.location}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Agenda Item"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-[#92a4c9] uppercase font-bold">Event Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="bg-[#111722] border border-[#2a3449] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
              placeholder="e.g. System Check"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#92a4c9] uppercase font-bold">Time</label>
              <input
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="bg-[#111722] border border-[#2a3449] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
                placeholder="00:00 AM"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#92a4c9] uppercase font-bold">Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="bg-[#111722] border border-[#2a3449] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
                placeholder="e.g. Sector 1"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="flex flex-col gap-1">
              <label className="text-xs text-[#92a4c9] uppercase font-bold">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="bg-[#111722] border border-[#2a3449] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
              >
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#92a4c9] uppercase font-bold">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="bg-[#111722] border border-[#2a3449] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
              >
                <option value="primary">Primary (Blue)</option>
                <option value="warning">Warning (Yellow)</option>
                <option value="danger">Danger (Red)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm text-[#92a4c9] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium shadow-lg shadow-primary/20"
            >
              Add Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Agenda;

import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import PhoneInput from 'react-phone-input-2';
import Select from 'react-select';

import 'react-datepicker/dist/react-datepicker.css';
import 'react-phone-input-2/lib/style.css';
import "bootstrap/dist/css/bootstrap.min.css";

const doctorOptions = [
  { value: 'George William', label: 'George William' },
  { value: 'Helen Jones', label: 'Helen Jones' },
  { value: 'Kofi Owusu Boahene', label: 'Kofi Owusu Boahene' },
  { value: 'Akwasi Owusu', label: 'Akwasi Owusu' },
  { value: 'Samuel Mensah', label: 'Samuel Mensah' },
  { value: 'Kofi Boahene', label: 'Kofi Boahene' },
];

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
];

const statusOptions = [
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'pending', label: 'Pending' },
  { value: 'cancelled', label: 'Cancelled' },
];

const nurseOptions = [
  { value: 'nurseA', label: 'Nurse A' },
  { value: 'nurseB', label: 'Nurse B' },
  { value: 'nurseC', label: 'Nurse C' },
];

const paymentModes = [
  { value: 'cash', label: 'Cash' },
  { value: 'online', label: 'Online' },
];

const paymentStatusOptions = [
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
];

const consultantOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

export default function PatientForm() {
  const [date, setDate] = useState(null);
  const [timeRange, setTimeRange] = useState('');
  const [patientName, setPatientName] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [doctor, setDoctor] = useState(null);
  const [priority, setPriority] = useState(null);
  const [consultant, setConsultant] = useState(null);
  const [status, setStatus] = useState(null);
  const [nurse, setNurse] = useState('');
  const [caseId, setCaseId] = useState('');
  const [encounterId, setEncounterId] = useState('');
  const [paymentMode, setPaymentMode] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [savedPatients, setSavedPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [saved, setSaved] = useState(false);

  // New state for modal
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});

  const resetForm = () => {
    setDate(null);
    setTimeRange('');
    setPatientName('');
    setGender('');
    setEmail('');
    setPhone('');
    setDoctor(null);
    setPriority(null);
    setConsultant(null);
    setStatus(null);
    setNurse('');
    setCaseId('');
    setEncounterId('');
    setPaymentMode(null);
    setPaymentStatus(null);
    setSelectedPatient(null);
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (patientName.trim()) {
      setSavedPatients([...savedPatients, { value: patientName, label: patientName }]);
      setSaved(true);

      setFormData({
        date: date ? date.toLocaleDateString() : '',
        timeRange,
        patientName,
        gender,
        email,
        phone,
        doctor: doctor ? doctor.label : '',
        priority: priority ? priority.label : '',
        consultant: consultant ? consultant.label : '',
        status: status ? status.label : '',
        nurse,
        caseId,
        encounterId,
        paymentMode: paymentMode ? paymentMode.label : '',
        paymentStatus: paymentStatus ? paymentStatus.label : '',
      });

      setShowModal(true);
    }
  };

  const handleSelectPatient = (selected) => {
    setSelectedPatient(selected);
    setPatientName(selected.label);
    setSaved(false);
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div
        className="d-flex flex-wrap justify-content-start align-items-start mb-4 p-3 rounded position-relative"
        style={{
          background: 'linear-gradient(to right, #2196F3, #00BFFF)',
          color: 'white',
          gap: '20px',
        }}
      >
        {/* Select Patient */}
        <div style={{ flex: '1 1 48%', minWidth: '280px' }}>
          <label className="form-label text-white mb-2">Select Patient</label>
          <Select
            options={savedPatients}
            placeholder="Select Patient"
            value={selectedPatient}
            onChange={handleSelectPatient}
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: 'white',
                borderColor: '#00BFFF',
                height: '45px',
              }),
              singleValue: (base) => ({
                ...base,
                color: '#00BFFF',
                fontWeight: 'bold',
              }),
            }}
          />
        </div>

        {/* Add New Patient */}
        <div style={{ flex: '1 1 48%', minWidth: '280px' }}>
          <label className="form-label text-white mb-2">Add New Patient</label>
          <button
            className="btn w-100"
            style={{
              backgroundColor: 'white',
              color: '#00BFFF',
              border: '1px solid #00BFFF',
              fontWeight: 'bold',
              height: '45px',
            }}
            onClick={resetForm}
          >
            + New Patient
          </button>
        </div>

        {/* Close Icon */}
        <button
          className="btn position-absolute"
          style={{
            top: '10px',
            right: '10px',
            backgroundColor: 'white',
            color: '#00BFFF',
            border: 'none',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            lineHeight: '1',
          }}
          onClick={() => console.log('Close clicked')}
        >
          ×
        </button>
      </div>

      {/* Form */}
      <form className="border p-4 rounded shadow-sm bg-light">
        <div className="row mb-3">
          <div className="col-md-3 mb-3">
            <label className="form-label">Date <span className="text-danger">*</span></label>
            <DatePicker
              selected={date}
              onChange={setDate}
              className="form-control"
              placeholderText="mm / dd / yyyy"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Time Range <span className="text-danger">*</span></label>
            <input
              type="text"
              className="form-control"
              value={timeRange}
              onChange={e => setTimeRange(e.target.value)}
              placeholder="09:00 AM - 10:00 AM"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Patient Name <span className="text-danger">*</span></label>
            <input
              type="text"
              className="form-control"
              value={patientName}
              onChange={e => setPatientName(e.target.value)}
              placeholder="Enter patient name"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Gender</label>
            <select
              className="form-control"
              value={gender}
              onChange={e => setGender(e.target.value)}
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 mb-3">
            <label className="form-label">Doctor</label>
            <Select
              options={doctorOptions}
              value={doctor}
              onChange={setDoctor}
              placeholder="Select doctor"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Appointment Priority</label>
            <Select
              options={priorityOptions}
              value={priority}
              onChange={setPriority}
              placeholder="--Select--"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Live Consultant (On Video Conference)</label>
            <Select
              options={consultantOptions}
              value={consultant}
              onChange={setConsultant}
              placeholder="--Select--"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter email"
            />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 mb-3">
            <label className="form-label">Phone</label>
            <PhoneInput
              country={'gh'}
              value={phone}
              onChange={setPhone}
              inputClass="form-control"
              containerClass="w-100"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Status</label>
            <Select
              options={statusOptions}
              value={status}
              onChange={setStatus}
              placeholder="--Select--"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Nurse</label>
            <Select
              options={nurseOptions}
              value={nurse}
              onChange={setNurse}
              placeholder="Select nurse"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">case Id</label>
            <input
              type="text"
              className="form-control"
              value={caseId}
              onChange={e => setCaseId(e.target.value)}
              placeholder="Case ID"
            />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 mb-3">
            <label className="form-label">Encounter Id</label>
            <input
              type="text"
              className="form-control"
              value={encounterId}
              onChange={e => setEncounterId(e.target.value)}
              placeholder="Encounter ID"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Payment Mode</label>
            <Select
              options={paymentModes}
              value={paymentMode}
              onChange={setPaymentMode}
              placeholder="Cash"
            />
          </div>
          <div className="col-md-3 mb-3">
            <label className="form-label">Payment Status</label>
            <Select
              options={paymentStatusOptions}
              value={paymentStatus}
              onChange={setPaymentStatus}
              placeholder="--Select--"
            />
          </div>
          <div className="col-md-3 mb-3 d-flex align-items-end">
            <button
              className="btn btn-primary w-100"
              style={{ backgroundColor: '#2196F3', color: 'white' }}
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="mt-3 text-success fw-bold text-end">
             Saved successfully!
          </div>
        )}
      </form>

      {/* Modal Popup */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Patient Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <table className="table table-bordered">
                  <tbody>
                    {Object.entries(formData).map(([key, value]) => (
                      <tr key={key}>
                        <th style={{ textTransform: 'capitalize' }}>{key}</th>
                        <td>{value || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
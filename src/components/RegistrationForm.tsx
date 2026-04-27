"use client";

import { useState } from "react";

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    // Camper Info
    camperFirstName: "", camperMiddleName: "", camperLastName: "", gender: "Male",
    currentSchool: "", grade: "", birthdate: "", age: "",
    addressStreet: "", addressCity: "", addressState: "", addressZip: "", shirtSize: "Medium",
    reqBirthCert: false, reqParentId: false, reqPhysical: false,
    weeksAttending: "", personResponsibleForPayment: "", personResponsiblePhone: "",
    // Parent 1
    p1FirstName: "", p1MiddleName: "", p1LastName: "", p1AddressStreet: "", p1AddressCity: "", p1AddressState: "", p1AddressZip: "",
    p1Phone: "", p1CellPhone: "", p1Email: "", p1Occupation: "", p1Employer: "",
    // Parent 2
    p2FirstName: "", p2MiddleName: "", p2LastName: "", p2AddressStreet: "", p2AddressCity: "", p2AddressState: "", p2AddressZip: "",
    p2Phone: "", p2CellPhone: "", p2Email: "", p2Occupation: "", p2Employer: "",
    // Emergency Contact 1
    em1FirstName: "", em1MiddleName: "", em1LastName: "", em1Relationship: "", em1CellPhone: "",
    // Emergency Contact 2
    em2FirstName: "", em2MiddleName: "", em2LastName: "", em2Relationship: "", em2CellPhone: "",
    // Medical
    medicalProblems: "", paramedicNeeded: false, foodAllergies: "", medicationAllergies: "", specialDiet: "",
    insuranceCompany: "", policyNumber: "", physicianName: "", physicianPhone: "",
    // Initials & Signature
    regFeeInitials: "", tuitionInitials: "", photoInitials: "", liabilityInitials: "",
    signatureFirstName: "", signatureMiddleName: "", signatureLastName: "", signatureDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const nextStep = () => { setStep((prev) => prev + 1); window.scrollTo(0, 0); };
  const prevStep = () => { setStep((prev) => prev - 1); window.scrollTo(0, 0); };

  const submitForm = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (result.success) {
        setSuccess(true);
      } else {
        setErrorMsg(result.error || "Failed to submit form");
      }
    } catch (err) {
      setErrorMsg("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card" style={{textAlign: 'center', padding: '3rem 2rem'}}>
        <h2 className="title" style={{marginBottom: '1rem'}}>Registration Submitted!</h2>
        <div style={{fontSize: '4rem', marginBottom: '1rem'}}>✅</div>
        <p className="subtitle" style={{borderBottom: 'none'}}>Thank you for registering for Allegro Summer Camp.</p>
        <p style={{color: 'var(--text-muted)'}}>
          We have forwarded your details to our database. A SignNow document preview will be sent 
          to the provided email for final review and digital signature.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="step-indicator">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`step ${step === s ? "active" : step > s ? "completed" : ""}`}>
            {s}
          </div>
        ))}
      </div>

      <form onSubmit={step === 4 ? submitForm : (e) => { e.preventDefault(); nextStep(); }}>
        {errorMsg && <div className="notification error">{errorMsg}</div>}

        {step === 1 && (
          <div>
            <h2 className="subtitle">Step 1: Camper Information</h2>
            <div className="form-group">
              <label>Camper Name</label>
              <div className="form-row">
                <input required placeholder="First Name" name="camperFirstName" value={formData.camperFirstName} onChange={handleChange} />
                <input placeholder="Middle Name" name="camperMiddleName" value={formData.camperMiddleName} onChange={handleChange} />
                <input required placeholder="Last Name" name="camperLastName" value={formData.camperLastName} onChange={handleChange} />
              </div>
            </div>
            
            <div className="form-group form-row">
              <div>
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label>Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} />
              </div>
              <div>
                <label>Birth Date</label>
                <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group form-row">
              <div>
                <label>Current School</label>
                <input name="currentSchool" value={formData.currentSchool} onChange={handleChange} />
              </div>
              <div>
                <label>Grade</label>
                <input name="grade" value={formData.grade} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Address</label>
              <input style={{marginBottom: '0.5rem'}} placeholder="Street Address" name="addressStreet" value={formData.addressStreet} onChange={handleChange} required />
              <div className="form-row">
                <input placeholder="City" name="addressCity" value={formData.addressCity} onChange={handleChange} required />
                <input placeholder="State" name="addressState" value={formData.addressState} onChange={handleChange} required />
                <input placeholder="Zip Code" name="addressZip" value={formData.addressZip} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Shirt Size</label>
              <select name="shirtSize" value={formData.shirtSize} onChange={handleChange}>
                <option value="Youth">Youth</option>
                <option value="Adult">Adult</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
                <option value="XLarge">XLarge</option>
                <option value="XXLarge">XXLarge</option>
              </select>
            </div>

            <div className="form-group">
              <label>Weeks Attending</label>
              <input placeholder="e.g. 6/8-6/12, 6/15-6/19... " name="weeksAttending" value={formData.weeksAttending} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Person Responsible for Payment</label>
              <div className="form-row">
                <input placeholder="Name" name="personResponsibleForPayment" value={formData.personResponsibleForPayment} onChange={handleChange} required />
                <input placeholder="Phone" name="personResponsiblePhone" value={formData.personResponsiblePhone} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Required Documents Submitted?</label>
              <div className="checkbox-group">
                <input type="checkbox" id="bc" name="reqBirthCert" checked={formData.reqBirthCert} onChange={handleChange} /> <label htmlFor="bc" style={{display:'inline', fontWeight:'normal'}}>Birth Certificate</label>
              </div>
              <div className="checkbox-group">
                <input type="checkbox" id="pid" name="reqParentId" checked={formData.reqParentId} onChange={handleChange} /> <label htmlFor="pid" style={{display:'inline', fontWeight:'normal'}}>Parent/Guardian ID</label>
              </div>
              <div className="checkbox-group">
                <input type="checkbox" id="ph" name="reqPhysical" checked={formData.reqPhysical} onChange={handleChange} /> <label htmlFor="ph" style={{display:'inline', fontWeight:'normal'}}>Physical & Vaccination</label>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="subtitle">Step 2: Contacts</h2>
            <h3 style={{marginBottom: '1rem'}}>Parent/Guardian #1</h3>
            <div className="form-group form-row">
              <input required placeholder="First Name" name="p1FirstName" value={formData.p1FirstName} onChange={handleChange} />
              <input required placeholder="Last Name" name="p1LastName" value={formData.p1LastName} onChange={handleChange} />
            </div>
            <div className="form-group form-row">
              <input required placeholder="Cell Phone" name="p1CellPhone" value={formData.p1CellPhone} onChange={handleChange} />
              <input required type="email" placeholder="Email Address" name="p1Email" value={formData.p1Email} onChange={handleChange} />
            </div>
            <div className="form-group form-row">
              <input placeholder="Occupation" name="p1Occupation" value={formData.p1Occupation} onChange={handleChange} />
              <input placeholder="Employer" name="p1Employer" value={formData.p1Employer} onChange={handleChange} />
            </div>

            <h3 style={{marginBottom: '1rem', marginTop: '2rem'}}>Emergency Contact #1 (Alternate Pickup)</h3>
            <div className="form-group form-row">
              <input required placeholder="First Name" name="em1FirstName" value={formData.em1FirstName} onChange={handleChange} />
              <input required placeholder="Last Name" name="em1LastName" value={formData.em1LastName} onChange={handleChange} />
            </div>
            <div className="form-group form-row">
              <input required placeholder="Relationship to Camper" name="em1Relationship" value={formData.em1Relationship} onChange={handleChange} />
              <input required placeholder="Cell Phone" name="em1CellPhone" value={formData.em1CellPhone} onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="subtitle">Step 3: Medical Information</h2>
            <div className="form-group">
              <label>List any medical problems (Diabetes, Asthma, Seizures) & Medications:</label>
              <textarea placeholder="Leave blank if none" rows={3} name="medicalProblems" value={formData.medicalProblems} onChange={handleChange}></textarea>
            </div>
            
            <div className="form-group checkbox-group">
              <input type="checkbox" id="pn" name="paramedicNeeded" checked={formData.paramedicNeeded} onChange={handleChange} />
              <label htmlFor="pn" style={{display:'inline', fontWeight:'normal'}}>If Camper has a medical problem that requires treatment, should paramedic be called?</label>
            </div>

            <div className="form-group">
              <label>Food Allergies (Explain here if any)</label>
              <input name="foodAllergies" value={formData.foodAllergies} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Medication Allergies (Explain here if any)</label>
              <input name="medicationAllergies" value={formData.medicationAllergies} onChange={handleChange} />
            </div>

            <h3 style={{marginBottom: '1rem', marginTop: '2rem'}}>Insurance Details</h3>
            <div className="form-group form-row">
              <input placeholder="Medical Insurance Company" name="insuranceCompany" value={formData.insuranceCompany} onChange={handleChange} />
              <input placeholder="Policy #" name="policyNumber" value={formData.policyNumber} onChange={handleChange} />
            </div>
            <div className="form-group form-row">
              <input placeholder="Family Physician Name" name="physicianName" value={formData.physicianName} onChange={handleChange} />
              <input placeholder="Physician Phone" name="physicianPhone" value={formData.physicianPhone} onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="subtitle">Step 4: Agreements & Signature</h2>
            
            <div className="form-group" style={{background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px'}}>
              <p style={{fontSize: '0.875rem', marginBottom: '0.5rem'}}>
                <strong>REGISTRATION:</strong> $75 (due at the time of Camp Registration)
              </p>
              <input required placeholder="Initials" name="regFeeInitials" value={formData.regFeeInitials} onChange={handleChange} style={{width: '100px'}} />
            </div>

            <div className="form-group" style={{background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px'}}>
              <p style={{fontSize: '0.875rem', marginBottom: '0.5rem'}}>
                <strong>SUMMER CAMP TUITION & PAYMENT:</strong> $175 per week (due every Monday)... CASH & ZELLE ONLY.
              </p>
              <input required placeholder="Initials" name="tuitionInitials" value={formData.tuitionInitials} onChange={handleChange} style={{width: '100px'}} />
            </div>

            <div className="form-group" style={{background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px'}}>
              <p style={{fontSize: '0.875rem', marginBottom: '0.5rem'}}>
                <strong>PHOTO RELEASE & LIABILITY:</strong> Provide initials to agree to photo release policies and liability discharges.
              </p>
              <div className="form-row">
                  <input required placeholder="Photo Initials" name="photoInitials" value={formData.photoInitials} onChange={handleChange} />
                  <input required placeholder="Liability Initials" name="liabilityInitials" value={formData.liabilityInitials} onChange={handleChange} />
              </div>
            </div>

            <h3 style={{marginBottom: '1rem', marginTop: '2rem'}}>Final Electronic Signature</h3>
            <p style={{fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem'}}>
              By typing your name below, you consent to St. Michael the Archangel Catholic School & Allegro Summer Camp policies.
            </p>
            <div className="form-group form-row">
              <input required placeholder="First Name" name="signatureFirstName" value={formData.signatureFirstName} onChange={handleChange} />
              <input required placeholder="Last Name" name="signatureLastName" value={formData.signatureLastName} onChange={handleChange} />
              <input required type="date" name="signatureDate" value={formData.signatureDate} onChange={handleChange} />
            </div>
          </div>
        )}

        <div className="button-group">
          {step > 1 && (
            <button type="button" className="btn btn-secondary" onClick={prevStep} disabled={loading}>Back</button>
          )}
          {step < 4 ? (
            <button type="submit" className="btn btn-primary">Next Step</button>
          ) : (
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Submitting..." : "Submit Registration"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

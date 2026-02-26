import React, { useState } from 'react';
import './App.css';

// Complete Nationality List
const nationalities = ["Afghan", "Albanian", "Algerian", "American", "Andorran", "Angolan", "Antiguan", "Argentine", "Armenian", "Australian", "Austrian", "Azerbaijani", "Bahamian", "Bahraini", "Bangladeshi", "Barbadian", "Belarusian", "Belgian", "Belizean", "Beninese", "Bhutanese", "Bolivian", "Bosnian", "Brazilian", "British", "Bruneian", "Bulgarian", "Burkinese", "Burundian", "Cambodian", "Cameroonian", "Canadian", "Cape Verdean", "Central African", "Chadian", "Chilean", "Chinese", "Colombian", "Comoran", "Congolese", "Costa Rican", "Croatian", "Cuban", "Cypriot", "Czech", "Danish", "Djiboutian", "Dominican", "Dutch", "East Timorese", "Ecuadorean", "Egyptian", "Emirati", "Equatorial Guinean", "Eritrean", "Estonian", "Ethiopian", "Fijian", "Filipino", "Finnish", "French", "Gabonese", "Gambian", "Georgian", "German", "Ghanaian", "Greek", "Grenadian", "Guatemalan", "Guinean", "Guyanese", "Haitian", "Honduran", "Hungarian", "Icelandic", "Indian", "Indonesian", "Iranian", "Iraqi", "Irish", "Israeli", "Italian", "Ivorian", "Jamaican", "Japanese", "Jordanian", "Kazakhstani", "Kenyan", "Kiribati", "Kuwaiti", "Kyrgyzstani", "Laotian", "Latvian", "Lebanese", "Lesothan", "Liberian", "Libyan", "Liechtensteiner", "Lithuanian", "Luxembourger", "Macedonian", "Malagasy", "Malawian", "Malaysian", "Maldivian", "Malian", "Maltese", "Marshallese", "Mauritanian", "Mauritian", "Mexican", "Micronesian", "Moldovan", "Monacan", "Mongolian", "Moroccan", "Mozambican", "Namibian", "Nauruan", "Nepalese", "New Zealander", "Nicaraguan", "Nigerian", "Nigerien", "North Korean", "Norwegian", "Omani", "Pakistani", "Palauan", "Panamanian", "Papua New Guinean", "Paraguayan", "Peruvian", "Polish", "Portuguese", "Qatari", "Romanian", "Russian", "Rwandan", "Saint Lucian", "Salvadoran", "Samoan", "San Marinese", "Sao Tomean", "Saudi", "Senegalese", "Serbian", "Seychellois", "Sierra Leonean", "Singaporean", "Slovak", "Slovenian", "Solomon Islander", "Somali", "South African", "South Korean", "Spanish", "Sri Lankan", "Sudanese", "Surinamese", "Swazi", "Swedish", "Swiss", "Syrian", "Taiwanese", "Tajik", "Tanzanian", "Thai", "Togolese", "Tongan", "Trinidadian", "Tunisian", "Turkish", "Turkmen", "Tuvaluan", "Ugandan", "Ukrainian", "Uruguayan", "Uzbekistani", "Vanuatuan", "Vatican City", "Venezuelan", "Vietnamese", "Yemenite", "Zambian", "Zimbabwean"];

// Specific Mapping for Cascading Dropdowns
const programData = {
  "College of Engineering and Architecture": [
    "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", 
    "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering", 
    "BS Industrial Engineering", "BS Mechanical Engineering"
  ],
  "College of Computer Studies": [
    "BS Computer Science", "BS Data Science and Analytics", 
    "BS Entertainment and Multimedia Computing", "BS Information Technology"
  ],
  "College of Business Education": [
    "BS Accountancy", "BS Accounting Information System", "BS Business Administration", 
    "Financial Management", "Human Resource Management", "Logistics and Supply Chain Management", 
    "Marketing Management"
  ],
  "College of Arts": [
    "Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"
  ],
  "Doctorate Degrees": [
    "Doctor in Information Technology", 
    "Doctor of Engineering with Specialization in Computer Engineering", 
    "Doctor of Philosophy in Computer Science"
  ],
  "Master's Degrees": [
    "Master in Information Systems", "Master in Information Technology", 
    "Master in Logistics and Supply Chain Management", 
    "Master of Engineering with Specialization in Civil Engineering", 
    "Master of Engineering with Specialization in Computer Engineering", 
    "Master of Engineering with Specialization in Electrical Engineering", 
    "Master of Engineering with Specialization in Electronics Engineering", 
    "Master of Engineering with Specialization in Industrial Engineering", 
    "Master of Engineering with Specialization in Mechanical Engineering", 
    "Master of Science in Computer Science"
  ]
};

function App() {
  const [academicLevel, setAcademicLevel] = useState("Undergraduate");
  const [selectedCollege, setSelectedCollege] = useState("");
  const [formData, setFormData] = useState({
    firstName: "", middleName: "", lastName: "", religion: "",
    mobile: "", landline: "", gsYear: "", jhsYear: "", shsYear: ""
  });

  // Name Validation: Letters Only (Max 30)
  const handleNameChange = (e) => {
    const { name, value } = e.target;
    const cleanValue = value.replace(/[^a-zA-Z\s]/g, "");
    if (cleanValue.length <= 30) {
      setFormData({ ...formData, [name]: cleanValue });
    }
  };

  // Number Validation: Digits Only (Max 11 for mobile, 8 for landline, 4 for year)
  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    const cleanValue = value.replace(/[^0-9]/g, "");
    const limit = name === "mobile" ? 11 : name.includes("Year") ? 4 : 8;
    if (cleanValue.length <= limit) {
      setFormData({ ...formData, [name]: cleanValue });
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="App">
      <header>
        <h2>ADEi University</h2>
        <h3>Student Enrollment Portal</h3>
      </header>

      <form onSubmit={(e) => { e.preventDefault(); alert("Enrolled Successfully!"); }}>
        
        {/* PERSONAL INFORMATION */}
        <fieldset>
          <legend>Personal Information</legend>
          <div className="grid-container">
            <label>First Name <input name="firstName" type="text" value={formData.firstName} onChange={handleNameChange} required /></label>
            <label>Middle Name <input name="middleName" type="text" value={formData.middleName} onChange={handleNameChange} /></label>
            <label>Last Name <input name="lastName" type="text" value={formData.lastName} onChange={handleNameChange} required /></label>
            <label>Suffix <input type="text" placeholder="e.g. Jr, III" maxLength="10" /></label>
            <label>Date of Birth <input type="date" min="1900-01-01" max={today} onKeyDown={(e) => e.preventDefault()} required /></label>
            <label>Gender
              <select required>
                <option value="">--Select--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </label>
            <label>Nationality
              <select required>
                <option value="">--Select--</option>
                {nationalities.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label>Religion <input name="religion" type="text" value={formData.religion} onChange={handleNameChange} required /></label>
          </div>
        </fieldset>

        {/* CONTACT DETAILS */}
        <fieldset>
          <legend>Contact Details</legend>
          <div className="grid-container">
            <label>Email Address <input type="email" required /></label>
            <label>Mobile Number <input name="mobile" type="tel" value={formData.mobile} onChange={handleNumberChange} required placeholder="11 digits" /></label>
            <label>Landline <input name="landline" type="tel" value={formData.landline} onChange={handleNumberChange} placeholder="8 digits" /></label>
            <label>Street Address <input type="text" required maxLength="100" /></label>
            <label>Barangay <input type="text" required maxLength="50" /></label>
            <label>City <input type="text" required maxLength="50" /></label>
            <label>Province <input type="text" required maxLength="50" /></label>
            <label>Zip Code <input type="text" required maxLength="6" /></label>
          </div>
        </fieldset>

        {/* ACADEMIC HISTORY */}
        <fieldset>
          <legend>Academic History</legend>
          <div className="grid-container">
            <label>Grade School Name <input type="text" required /></label>
            <label>Grade School Address <input type="text" required /></label>
            <label>Year Graduated in Grade School <input name="gsYear" type="text" value={formData.gsYear} onChange={handleNumberChange} required /></label>
            <label>Junior High School Name<input type="text" required /></label>
            <label>Junior High School Address <input type="text" required /></label>
            <label>Year Graduated in Junior High School <input name="jhsYear" type="text" value={formData.jhsYear} onChange={handleNumberChange} required /></label>
            <label>Senior High School Name<input type="text" required /></label>
            <label>Senior High School Address <input type="text" required /></label>
            <label>Year Graduated in Senior High School <input name="shsYear" type="text" value={formData.shsYear} onChange={handleNumberChange} required /></label>
            <label>Grade Average <input type="number" step="0.01" required /></label>
          </div>
        </fieldset>

        {/* ENROLLMENT CHOICES (The Requested Update) */}
        <fieldset>
          <legend>Enrollment Choices</legend>
          <div className="radio-group">
            <p>Academic Level:</p>
            <label><input type="radio" name="level" checked={academicLevel === "Undergraduate"} onChange={() => { setAcademicLevel("Undergraduate"); setSelectedCollege(""); }} /> Undergraduate</label>
            <label><input type="radio" name="level" checked={academicLevel === "Graduate"} onChange={() => { setAcademicLevel("Graduate"); setSelectedCollege(""); }} /> Graduate</label>
          </div>

          <div className="radio-group">
            <p>Semester:</p>
            <label><input type="radio" name="semester" required /> First Semester</label>
            <label><input type="radio" name="semester" /> Second Semester</label>
          </div>

          <div className="grid-container">
            <label>College Department
              <select value={selectedCollege} onChange={(e) => setSelectedCollege(e.target.value)} required>
                <option value="">--Select College--</option>
                {academicLevel === "Undergraduate" ? (
                  <>
                    <option value="College of Engineering and Architecture">College of Engineering and Architecture</option>
                    <option value="College of Computer Studies">College of Computer Studies</option>
                    <option value="College of Business Education">College of Business Education</option>
                    <option value="College of Arts">College of Arts</option>
                  </>
                ) : (
                  <>
                    <option value="Doctorate Degrees">Doctorate Degrees</option>
                    <option value="Master's Degrees">Master's Degrees</option>
                  </>
                )}
              </select>
            </label>

            <label>Degree Program
              <select required disabled={!selectedCollege}>
                <option value="">--Select Program--</option>
                {selectedCollege && programData[selectedCollege].map((prog) => (
                  <option key={prog} value={prog}>{prog}</option>
                ))}
              </select>
            </label>
          </div>
        </fieldset>

        <button type="submit" className="submit-btn">Submit Registration</button>
      </form>
    </div>
  );
}

export default App;
// ==================== FINAL SCRIPT WITH UNIQUE DOCTOR PHOTOS ====================
const doctorsData = [
    {
        name: "Dr. Parikshit R",
        specialty: "General Physician",
        image: "images/pari.jpg",
        bio: "15+ years experience in internal medicine"
    },
    {
        name: "Dr. Bhuvaneshwar K",
        specialty: "Pediatrician",
        image: "images/bhuvi.jpg",
        bio: "Expert in child healthcare and vaccinations"
    },
    {
        name: "Dr. RS Nithin Ganesh",
        specialty: "Gynacologist",
        image: "images/nithin.jpg",
        bio: "Expert in women's health and reproductive care"
    },
    {
        name: "Dr. Divij Belliappa",
        specialty: "Cardiologist",
        image: "images/divij.jpg",
        bio: "Heart specialist with 12+ years experience"
    },
    {
        name: "Dr. Likith Gowda",
        specialty: "Endocrinologist",
        image: "images/liki.jpg",
        bio: "Diabetes and hormonal disorders expert"
    },
    {
        name: "Dr. Poorvi PG",
        specialty: "Pulmonologist",
        image: "images/poorvi.jpg",
        bio: "Respiratory and lung health specialist"
    },
    {
        name: "Dr. D Srinidhi",
        specialty: "Gastroenterologist",
        image: "images/nidhi.jpg",
        bio: "Digestive health and endoscopy expert"
    },
    {
        name: "Dr. Akshaya",
        specialty: "General Physician",
        image: "images/akshaya.jpg",
        bio: "Compassionate care with 10+ years experience"
    }
];

function loadDoctors() {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;
    
    grid.innerHTML = doctorsData.map(doc => `
        <div class="doctor-card">
            <img src="${doc.image}" alt="${doc.name}" loading="lazy">
            <div class="doctor-info doctor-info--centered">
                <h3>${doc.name}</h3>
                <p class="specialty">${doc.specialty}</p>
                <p class="bio">${doc.bio}</p>
            </div>
        </div>
    `).join('');
}

function bookWithDoctor(name) {
    document.getElementById('doctor').value = name;
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
}

function updateDoctorOptions() {
    // Populate all doctors on page load
    const doctorSelect = document.getElementById('doctor');
    if (doctorSelect.children.length === 0) {
        doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        doctorsData.forEach(doc => {
            const opt = document.createElement('option');
            opt.value = doc.name;
            opt.textContent = `${doc.name} - ${doc.specialty}`;
            doctorSelect.appendChild(opt);
        });
    }
}

function updateServiceOptions() {
    const doctorName = document.getElementById('doctor').value;
    const serviceSelect = document.getElementById('service');
    
    if (!doctorName) {
        serviceSelect.innerHTML = '<option value="">Select a doctor first</option>';
        return;
    }
    
    const doctor = doctorsData.find(d => d.name === doctorName);
    if (!doctor) return;
    
    let services = [];
    
    // Map doctor specialties to services
    if (doctor.specialty.includes('General Physician')) {
        services = ['General Consultation', 'Health Checkup', 'Follow-up Consultation'];
    } else if (doctor.specialty.includes('Pediatrician')) {
        services = ['Pediatrics Checkup', 'Vaccination', 'Child Growth Assessment'];
    } else if (doctor.specialty.includes('Cardiologist')) {
        services = ['Cardiology Screening', 'Heart Checkup', 'ECG Consultation'];
    } else if (doctor.specialty.includes('Endocrinologist')) {
        services = ['Diabetes Management', 'Thyroid Checkup', 'Hormonal Imbalance'];
    } else if (doctor.specialty.includes('Pulmonologist')) {
        services = ['Respiratory Checkup', 'Lung Function Test', 'Asthma Consultation'];
    } else if (doctor.specialty.includes('Gastroenterologist')) {
        services = ['Digestive Health Consultation', 'GI Checkup', 'Endoscopy Consultation'];
    }
    
    // Always include general consultation as fallback
    if (!services.includes('General Consultation')) {
        services.push('General Consultation');
    }
    
    serviceSelect.innerHTML = '<option value="">Select Service</option>' + 
        services.map(s => `<option value="${s}">${s}</option>`).join('');
}

function recommendDoctor() {
    const service = document.getElementById('recService').value;
    if (!service) return alert("Please select a service");
    
    let recommendations = [];
    
    // Match services to doctors
    if (service.includes("General Consultation")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("General Physician"));
    } else if (service.includes("Pediatrics") || service.includes("Vaccination")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Pediatrician"));
    } else if (service.includes("Cardiology")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Cardiologist"));
    } else if (service.includes("Diabetes")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Endocrinologist"));
    } else if (service.includes("Respiratory") || service.includes("Lung")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Pulmonologist"));
    } else if (service.includes("Digestive") || service.includes("Gastro")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Gastroenterologist"));
    } else if (service.includes("Gynaecology") || service.includes("Gynacology")) {
        recommendations = doctorsData.filter(doc => doc.specialty.includes("Gynacologist"));
    }
    
    // Fallback to all doctors if no match
    if (recommendations.length === 0) {
        recommendations = doctorsData;
    }

    const html = recommendations.map(rec => `
        <div class="rec-card">
            <img src="${rec.image}" alt="${rec.name}" class="rec-card__image" loading="lazy">
            <div class="rec-card__details">
                <h3>${rec.specialty}</h3>
                <h2>${rec.name}</h2>
                <p class="specialty">${rec.bio}</p>
                <button class="btn btn-primary" onclick="bookWithDoctor('${rec.name}')">Book Now</button>
            </div>
        </div>
    `).join('');

    document.getElementById('recommendationResult').innerHTML = `<div class="rec-grid">${html}</div>`;
}

let lastAppointmentData = null;
let currentAppointmentId = null;

async function fetchAppointmentById() {
    const appointmentId = document.getElementById('manageAppointmentId').value.trim();
    const verifyEmail = document.getElementById('manageEmail').value.trim();
    const verifyPhone = document.getElementById('managePhone').value.trim();

    if (!appointmentId) {
        return alert('Please enter your booking ID to load the appointment.');
    }

    try {
        console.log(`Fetching appointment: ${appointmentId} from ${apiBaseUrl}/api/appointments/${appointmentId}`);
        const response = await fetch(`${apiBaseUrl}/api/appointments/${appointmentId}`);
        const data = await response.json();
        
        console.log('Server response:', data);
        
        if (!response.ok) {
            throw new Error(data.error || 'Appointment not found.');
        }

        const appointment = data;
        
        if (verifyEmail && appointment.email !== verifyEmail) {
            throw new Error(`Email does not match. Expected: ${appointment.email}`);
        }
        if (verifyPhone && appointment.phone !== verifyPhone) {
            throw new Error(`Phone does not match. Expected: ${appointment.phone}`);
        }

        populateAppointmentForm(appointment);
    } catch (err) {
        console.error('Fetch error:', err);
        alert(err.message || 'Unable to load appointment.');
    }
}

function populateAppointmentForm(appointment) {
    currentAppointmentId = appointment._id;
    lastAppointmentData = {
        name: appointment.name,
        email: appointment.email,
        phone: appointment.phone,
        doctor: appointment.doctor,
        service: appointment.service,
        date: appointment.date,
        time: appointment.time,
        notes: appointment.notes || '',
        bookingId: appointment.bookingId
    };

    document.getElementById('name').value = appointment.name;
    document.getElementById('email').value = appointment.email;
    document.getElementById('phone').value = appointment.phone;
    document.getElementById('age').value = appointment.age;
    document.getElementById('doctor').value = appointment.doctor;
    document.getElementById('date').value = appointment.date;
    document.getElementById('time').value = appointment.time;
    document.getElementById('notes').value = appointment.notes || '';
    document.getElementById('service').value = appointment.service;
    document.getElementById('saveButton').textContent = 'Update Appointment';
    document.getElementById('downloadReceiptBtn').disabled = false;
    document.getElementById('successText').innerHTML = `Loaded booking <strong>${appointment.bookingId}</strong>. Edit the details and submit to reschedule.`;
    document.getElementById('successMsg').style.display = 'block';
}

function clearManageMode() {
    currentAppointmentId = null;
    document.getElementById('saveButton').textContent = 'Confirm Booking';
    document.getElementById('manageAppointmentId').value = '';
    document.getElementById('manageEmail').value = '';
    document.getElementById('managePhone').value = '';
    document.getElementById('successMsg').style.display = 'none';
}

async function cancelAppointment() {
    if (!currentAppointmentId) {
        return alert('Load an appointment first before cancelling.');
    }

    if (!confirm('Are you sure you want to cancel this appointment?')) {
        return;
    }

    try {
        const response = await fetch(`${apiBaseUrl}/api/appointments/${currentAppointmentId}`, {
            method: 'DELETE'
        });
        const result = response.headers.get('content-type')?.includes('application/json')
            ? await response.json()
            : { error: response.statusText || 'Failed to cancel appointment' };

        if (!response.ok) throw new Error(result.error || 'Failed to cancel appointment');

        alert(result.message || 'Appointment cancelled successfully.');
        clearManageMode();
        document.getElementById('bookingForm').reset();
        document.getElementById('downloadReceiptBtn').disabled = true;
    } catch (err) {
        alert(err.message || 'Unable to cancel appointment.');
    }
}

// ==================== PDF FUNCTION ====================
async function downloadReceipt(data) {
    const info = data || lastAppointmentData;
    if (!info) {
        alert('Please book an appointment first before downloading the receipt.');
        return;
    }

    const doctorDetails = doctorsData.find(doc => doc.name === info.doctor) || {};
    const imageUrl = doctorDetails.image || '';
    const name = info.name.trim() || "Patient";
    const email = info.email || "Not provided";
    const phone = info.phone || "Not provided";
    const doctor = info.doctor || "Not Selected";
    const service = info.service || "Not Selected";
    const date = info.date || "Not Selected";
    const time = info.time || "Not Selected";
    const notes = info.notes || "None provided";
    const bookingId = info.bookingId || `HL-${Math.floor(100000 + Math.random() * 900000)}`;
    const fileName = `Appointment_${name.replace(/ /g, '_') || 'Patient'}.pdf`;

    const JsPDF = window.jsPDF || (window.jspdf && window.jspdf.jsPDF);
    if (!JsPDF) {
        alert('PDF library not loaded. Please reload the page and try again.');
        return;
    }

    const pdf = new JsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 40;

    pdf.setFillColor(248, 250, 247);
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');

    pdf.setFillColor(255, 255, 255);
    pdf.roundedRect(margin, margin, pageWidth - margin * 2, pageHeight - margin * 2, 20, 20, 'F');

    pdf.setFontSize(24);
    pdf.setTextColor(31, 111, 100);
    pdf.text('HealthyLife Medical Clinic', pageWidth / 2, margin + 40, { align: 'center' });

    pdf.setFontSize(14);
    pdf.setTextColor(97, 125, 120);
    pdf.text('Appointment Receipt', pageWidth / 2, margin + 65, { align: 'center' });

    pdf.setDrawColor(31, 111, 100);
    pdf.setLineWidth(1);
    pdf.line(margin + 20, margin + 80, pageWidth - margin - 20, margin + 80);

    let y = margin + 110;
    const labelX = margin + 30;
    const valueX = margin + 170;

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    pdf.text('Patient Name:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(name, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Email:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(email, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Phone:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(phone, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Doctor:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(doctor, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Service:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(service, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Date:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(date, valueX, y);

    y += 20;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Time:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(time, valueX, y);

    y += 30;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Booking ID:', labelX, y);
    pdf.setFont('helvetica', 'normal');
    pdf.text(bookingId, valueX, y);

    const notesY = y + 40;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Notes:', labelX, notesY);
    pdf.setFont('helvetica', 'normal');
    const splitNotes = pdf.splitTextToSize(notes, pageWidth - margin * 2 - 60);
    pdf.text(splitNotes, labelX, notesY + 20);

    if (imageUrl) {
        try {
            const imageData = await loadImageAsDataUrl(imageUrl);
            const imgWidth = 150;
            const imgHeight = 150;
            pdf.addImage(imageData, 'JPEG', pageWidth - margin - imgWidth - 20, margin + 100, imgWidth, imgHeight);
        } catch (err) {
            // ignore image load failures
        }
    }

    pdf.setFontSize(11);
    pdf.setTextColor(97, 125, 120);
    pdf.text('Thank you for choosing HealthyLife Medical Clinic. Please bring any relevant medical documents and arrive 10 minutes early.', margin + 30, pageHeight - margin - 50, { maxWidth: pageWidth - margin * 2 - 60 });

    pdf.save(fileName);
}

function loadImageAsDataUrl(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            resolve(canvas.toDataURL('image/jpeg', 0.92));
        };
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = url;
    });
}

const apiBaseUrl = window.location.protocol === 'file:'
    ? 'http://localhost:5000'
    : ((window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') && window.location.port !== '5000')
        ? 'http://localhost:5000'
        : '';

// Form Submit
document.getElementById('bookingForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const age = Number(document.getElementById('age').value);
    const doctor = document.getElementById('doctor').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value.trim();
    const service = document.getElementById('service').value;

    if (!doctor) return alert("Please select a doctor");

    try {
        const isUpdateMode = Boolean(currentAppointmentId);
        const endpoint = isUpdateMode
            ? `${apiBaseUrl}/api/appointments/${currentAppointmentId}`
            : `${apiBaseUrl}/api/appointments`;
        const method = isUpdateMode ? 'PUT' : 'POST';
        const payload = { name, email, phone, age, doctor, date, time, service, notes };

        if (isUpdateMode && lastAppointmentData?.bookingId) {
            payload.bookingId = lastAppointmentData.bookingId;
        }

        console.log(`Sending ${method} to ${endpoint}`, payload);
        const response = await fetch(endpoint, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        console.log(`Response status: ${response.status}`);
        const result = await response.json();
        console.log('Full server response:', result);

        if (!response.ok) throw new Error(result.error || 'Failed to save appointment');

        const appointment = result.appointment || result;
        const receiptData = {
            name: appointment.name,
            email: appointment.email,
            phone: appointment.phone,
            doctor: appointment.doctor,
            service: appointment.service,
            date: appointment.date,
            time: appointment.time,
            notes: appointment.notes || notes,
            bookingId: appointment.bookingId || payload.bookingId || `HL-${Math.floor(100000 + Math.random() * 900000)}`
        };
        lastAppointmentData = receiptData;

        if (isUpdateMode) {
            document.getElementById('successText').innerHTML = `✅ Appointment <strong>${receiptData.bookingId}</strong> updated successfully!`;
        } else {
            document.getElementById('successText').innerHTML = `✅ Appointment booked with <strong>${doctor}</strong>. Your booking ID is <strong>${receiptData.bookingId}</strong>.`;
        }

        document.getElementById('successMsg').style.display = 'block';
        const downloadBtn = document.getElementById('downloadReceiptBtn');
        if (downloadBtn) downloadBtn.disabled = false;
        downloadReceipt(receiptData);

        if (!isUpdateMode) {
            document.getElementById('bookingForm').reset();
        }
    } catch (error) {
        alert(error.message);
    }
});

window.onload = function() {
    loadDoctors();
    updateDoctorOptions();
};
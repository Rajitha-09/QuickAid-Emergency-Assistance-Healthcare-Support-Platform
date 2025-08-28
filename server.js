const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const pharmacyRoutes = require('./routes/pharmacyRoutes');
const authRoutes = require('./routes/authRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');
const db = require('./db');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const visitorRoutes = require('./routes/visitorRoutes');
const healthProfileRoutes = require('./routes/healthProfileRoutes');
const patientHistoryRoutes = require('./routes/patientHistoryRoutes');


const app = express();
const PORT = 5000;


app.use(cors());
app.use(bodyParser.json());

// Mount routes
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api', authRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/visitors', visitorRoutes);
app.use('/api/health-profile', healthProfileRoutes);
app.use('/api/patient-history', patientHistoryRoutes);





// Root route
app.get('/', (req, res) => {
  res.send('🚑 QuickAid API is running');
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { JsonForms } from '@jsonforms/react';
import { materialRenderers, materialCells } from '@jsonforms/material-renderers';
import { Dialog, DialogContent, DialogTitle, Button, Card, CardContent, Typography, Checkbox, FormControlLabel, CircularProgress, Box, Divider } from '@mui/material';
import { schema, uischema } from './onboardingSchema';
import { REGULATIONS_DATA } from './regData';
import './App.css';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, IconButton, Collapse 
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';


// --- NAVBAR COMPONENT (RESTORED SYNC) ---
const Navbar = ({ syncEnabled, setSyncEnabled, onClear }) => (
  <nav className="navbar">
    <div className="nav-links">
      <Link to="/">Dashboard</Link>
      <Link to="/processes">Processes</Link>
      <Link to="/regulations">Regulations</Link>
    </div>
    <div className="nav-controls">
      <FormControlLabel
        control={<Checkbox checked={syncEnabled} onChange={(e) => setSyncEnabled(e.target.checked)} />}
        label="Sync LocalStorage"
      />
      <Button variant="outlined" color="error" size="small" onClick={onClear}>Clear Data</Button>
    </div>
  </nav>
);

const ProcessRow = ({ proc }) => {
  const [open, setOpen] = React.useState(false);

  // Mocking Owner and Status based on compliance
  const owner = "Sarah Jenkins"; // Mocked Owner
  const statusColor = proc.isCompliant ? "bg-green" : "bg-red";
  const statusLabel = proc.isCompliant ? "Valid" : "Action Required";

  return (
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row"><strong>{proc.title}</strong></TableCell>
        <TableCell>
          <Box display="flex" alignItems="center">
            <span className={`traffic-light ${statusColor}`}></span>
            {statusLabel}
          </Box>
        </TableCell>
        <TableCell>{proc.timestamp}</TableCell>
        <TableCell>{owner}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box className="expanded-row-box">
              <Typography variant="subtitle2" gutterBottom component="div">
                Rule-Level Breakdown ({proc.regName})
              </Typography>
              <div className="rule-list">
                {proc.steps.map((step, idx) => {
                  // Mocking individual rule passing/failing
                  const isRulePassing = proc.isCompliant || Math.random() > 0.3;
                  return (
                    <div key={idx} className="rule-item">
                      <Typography variant="body2">{step}</Typography>
                      <Typography variant="caption" className={isRulePassing ? 'text-pass' : 'text-fail'}>
                        {isRulePassing ? '✓ PASS' : '✗ FAIL'}
                      </Typography>
                    </div>
                  );
                })}
              </div>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const ReportingActions = ({ activeRegs }) => {
  const getReports = (regId) => {
    const reportMap = {
      'aml-ctf-rules': [
        { name: 'Suspicious Matter Report (SMR)', type: 'Urgent' },
        { name: 'Large Transaction Report (TTR)', type: 'Routine' },
        { name: 'Designated Foreign Country Report', type: 'Routine' }
      ],
      'gdpr': [
        { name: 'Data Breach Notification', type: 'Critical' },
        { name: 'DPIA Periodic Filing', type: 'Annual' }
      ],
      'fca-handbook': [
        { name: 'RMAR Return', type: 'Quarterly' },
        { name: 'Complaints Return', type: 'Bi-Annual' }
      ]
    };
    return reportMap[regId] || [];
  };

  if (activeRegs.length === 0) return null;

  return (
    <div className="reporting-card">
      <Typography variant="subtitle2" gutterBottom>REPORTING ACTIONS</Typography>
      {activeRegs.map(reg => (
        <Box key={reg.id} mb={2}>
          <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
            {reg.agency}
          </Typography>
          {getReports(reg.id).map((rpt, i) => (
            <div key={i} className="action-item">
              <Typography variant="body2">{rpt.name}</Typography>
              <Button size="small" variant="outlined" sx={{ fontSize: '0.65rem' }}>File Report</Button>
            </div>
          ))}
        </Box>
      ))}
    </div>
  );
};

// --- NEW CALENDAR COMPONENT ---
const ComplianceCalendar = () => {
  const events = [
    { date: 'MAR 31', title: 'Annual AML Compliance Report', agency: 'AUSTRAC', desc: 'Mandatory 2025/26 Review' },
    { date: 'MAY 31', title: 'Motor Finance Redress Deadline', agency: 'FCA', desc: 'Final response period ends' },
    { date: 'JUL 01', title: 'Tranche 2 Obligations Start', agency: 'AUSTRAC', desc: 'Real Estate/Legal sectors captured' },
    { date: 'AUG 02', title: 'EU AI Act Enforcement', agency: 'GDPR/EC', desc: 'High-risk AI obligations apply' },
    { date: 'SEP 15', title: 'Annual Privacy Audit', agency: 'GDPR', desc: 'DPO internal review due' }
  ];

  return (
    <div className="calendar-widget">
      <Typography variant="h6" gutterBottom>Compliance Calendar 2026</Typography>
      {events.map((ev, i) => (
        <div key={i} className="calendar-event">
          <div className="event-date">{ev.date}</div>
          <div className="event-info">
            <strong>{ev.title}</strong>
            <span>{ev.agency} — {ev.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- REVISED DASHBOARD ---
const Dashboard = ({ profileData, processes }) => {
  // Logic to extract unique regulations currently in the process list
  const activeRegs = useMemo(() => {
    const ids = [...new Set(processes.map(p => p.regId))];
    return REGULATIONS_DATA.filter(r => ids.includes(r.id));
  }, [processes]);

  const stats = useMemo(() => {
    const total = processes.length;
    const passing = processes.filter(p => p.isCompliant).length;
    return { 
      score: total > 0 ? Math.round((passing / total) * 100) : 0,
      total,
      passing 
    };
  }, [processes]);

  return (
    <div className="container">
      <Typography variant="h4" gutterBottom>Executive Dashboard</Typography>
      
      <div className="dashboard-grid">
        {/* LEFT COLUMN: Health & Reporting */}
        <div className="column">
          <div className="health-kpi-row">
            <div className={`score-circle-mini ${stats.score > 70 ? 'pass' : 'fail'}`}>
              {stats.score}%
            </div>
            <div>
              <Typography variant="h6">Overall Health</Typography>
              <Typography variant="body2" color="textSecondary">
                {stats.passing} of {stats.total} processes compliant
              </Typography>
            </div>
          </div>

          <Divider />
          
          <div style={{ marginTop: '1rem' }}>
            <Typography variant="subtitle2" color="textSecondary">ACTIVE REGULATORS</Typography>
            {activeRegs.map(reg => (
              <Box key={reg.id} mt={1} mb={2}>
                <Typography variant="body2"><strong>{reg.name}</strong> ({reg.agency})</Typography>
                <div className="confidence-bar-bg"><div className="confidence-bar-fill bg-pass" style={{ width: '85%' }}></div></div>
              </Box>
            ))}
          </div>

          <ReportingActions activeRegs={activeRegs} />
        </div>

        {/* RIGHT COLUMN: Processes & Calendar */}
        <div className="column">
          <h3>Process Status Breakdown</h3>
          {processes.length === 0 ? (
            <p>No data available. Go to Regulations to begin.</p>
          ) : (
            <TableContainer component={Paper} className="process-table-container">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell />
                    <TableCell>Process Name</TableCell>
                    <TableCell>Validity</TableCell>
                    <TableCell>Last Updated</TableCell>
                    <TableCell>Owner</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {processes.map((proc) => (
                    <ProcessRow key={proc.id} proc={proc} />
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <ComplianceCalendar />
        </div>
      </div>
    </div>
  );
};

// --- REGULATION DETAIL & POPULATION LOGIC ---
const RegulationDetail = ({ userServices, onStartVerification }) => {
  const { regId } = useParams();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const reg = REGULATIONS_DATA.find(r => r.id === regId);
  
  if (!reg) return <p>Regulation not found.</p>;

  const handleStart = () => {
    setLoading(true);
    setTimeout(() => {
      onStartVerification(reg);
      setLoading(false);
      navigate('/processes');
    }, 3000);
  };

  return (
    <div className="regulation-detail">
      <Link to="/regulations">← Back</Link>
      <Typography variant="h4" gutterBottom>{reg.name}</Typography>
      <div className="requirements-section">
        <h3>Items to Autopopulate</h3>
        <ul>
          {reg.requirements.map((req, i) => (
            <li key={i}><strong>{req.title}</strong> ({req.steps.length} nested steps)</li>
          ))}
        </ul>
      </div>

      <Button variant="contained" color="primary" size="large" className="cta-button" disabled={loading} onClick={handleStart}>
        {loading ? <CircularProgress size={24} color="inherit" /> : "Start Verification Process"}
      </Button>
    </div>
  );
};

// --- MAIN APP ---
function App() {
  const [profileData, setProfileData] = useState(null);
  const [processes, setProcesses] = useState([]);
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [tempData, setTempData] = useState({});

  useEffect(() => {
    const savedProfile = localStorage.getItem('coreProfile');
    const savedProcesses = localStorage.getItem('processes');
    if (savedProfile) setProfileData(JSON.parse(savedProfile));
    if (savedProcesses) setProcesses(JSON.parse(savedProcesses));
    if (!savedProfile) setShowModal(true);
  }, []);

  const handleStartVerification = (reg) => {
    const newProcesses = reg.requirements.map(req => ({
      id: `${reg.id}-${Date.now()}-${req.title}`,
      regId: reg.id, // CRITICAL: Added for ReportingActions matching
      regName: reg.name,
      title: req.title,
      steps: req.steps,
      isCompliant: Math.random() > 0.3,
      timestamp: new Date().toLocaleDateString(),
      maintainer: "Ops Compliance Team",
      overseer: "Head of Risk",
      runConditions: "Monthly Review or Event-Triggered"
    }));

    const updated = [...processes, ...newProcesses];
    setProcesses(updated);
    if (syncEnabled) localStorage.setItem('processes', JSON.stringify(updated));
  };

  const clearData = () => { localStorage.clear(); window.location.reload(); };

  return (
    <BrowserRouter>
      <Navbar syncEnabled={syncEnabled} setSyncEnabled={setSyncEnabled} onClear={clearData} />
      <Routes>
        <Route path="/" element={<Dashboard profileData={profileData} processes={processes} />} />
        <Route path="/processes" element={<ProcessesPage processes={processes} />} />
        <Route path="/regulations" element={<RegulationsList />} />
        <Route path="/regulations/:regId" element={<RegulationDetail onStartVerification={handleStartVerification} />} />
      </Routes>
      <Dialog open={showModal} fullWidth maxWidth="md">
        <DialogTitle>Business Onboarding</DialogTitle>
        <DialogContent>
          <JsonForms schema={schema} uischema={uischema} data={tempData} renderers={materialRenderers} cells={materialCells} onChange={({ data }) => setTempData(data)} />
          <Button fullWidth variant="contained" onClick={() => { setProfileData(tempData); if (syncEnabled) localStorage.setItem('coreProfile', JSON.stringify(tempData)); setShowModal(false); }} style={{marginTop: '20px'}}>Complete</Button>
        </DialogContent>
      </Dialog>
    </BrowserRouter>
  );
}

const ProcessesPage = ({ processes }) => (
  <div className="container">
    <h2>Process Audit Trail</h2>
    {processes.length === 0 ? (
      <p>No active processes. Start one via the Regulations directory.</p>
    ) : (
      processes.map((proc, i) => (
        <Card key={i} className="process-audit-card" style={{ borderLeft: `6px solid ${proc.isCompliant ? '#4caf50' : '#f44336'}` }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="start">
              <Box>
                <Typography variant="h6">{proc.title}</Typography>
                <Typography variant="caption" color="textSecondary">
                  Reference: {proc.regName} • Executed: {proc.timestamp}
                </Typography>
              </Box>
              <div className={proc.isCompliant ? 'status-tag pass' : 'status-tag fail'}>
                {proc.isCompliant ? 'COMPLIANT' : 'NON-COMPLIANT'}
              </div>
            </Box>

            <Divider style={{ margin: '15px 0' }} />

            <div className="process-metadata-grid">
              <div>
                <strong>Maintainer</strong>
                <p>{proc.maintainer}</p>
              </div>
              <div>
                <strong>Run Conditions</strong>
                <p>{proc.runConditions}</p>
              </div>
              <div>
                <strong>Overseer</strong>
                <p>{proc.overseer}</p>
              </div>
            </div>

            <div className="steps-grid">
              {proc.steps.map((step, si) => (
                <div key={si} className="step-tag">
                  {proc.isCompliant ? '✓' : '⚠'} {step}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))
    )}
  </div>
);

// Sub-component for Regulation List
const RegulationsList = ({ userServices }) => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h2>Regulatory Directory</h2>
      <div className="tile-grid">
        {REGULATIONS_DATA.map((reg) => (
          <Card key={reg.id} className="regulation-tile" onClick={() => navigate(`/regulations/${reg.id}`)}>
            <CardContent>
              <Typography variant="overline">{reg.agency}</Typography>
              <Typography variant="h6">{reg.name}</Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default App;
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Test credentials
const credentials = {
  admin: { email: 'suraj@admin.com', password: 'bbms@admin' },
  donor: { email: 'donor@test.com', password: 'donor123' },
  hospital: { email: 'hospital@test.com', password: 'hospital123' },
  bloodLab: { email: 'bloodlab@test.com', password: 'bloodlab123' }
};

let tokens = {};

async function test(name, fn) {
  try {
    await fn();
    console.log(`✅ ${name}`);
    return true;
  } catch (error) {
    console.log(`❌ ${name}`);
    console.log(`   Error: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

async function login(role = 'admin') {
  const response = await axios.post(`${API_BASE}/auth/login`, credentials[role]);
  tokens[role] = response.data.token;
  return response.data.token;
}

async function runTests() {
  console.log('\n🧪 BLOOD BANK MANAGEMENT SYSTEM - API TEST SUITE\n');
  console.log('═══════════════════════════════════════════════════\n');

  let passed = 0, failed = 0;

  // AUTH TESTS
  console.log('📌 AUTHENTICATION MODULE\n');
  
  if (await test('Login as Admin', async () => {
    await login('admin');
  })) passed++; else failed++;

  if (await test('Login as Donor', async () => {
    await login('donor');
  })) passed++; else failed++;

  if (await test('Login as Hospital', async () => {
    await login('hospital');
  })) passed++; else failed++;

  if (await test('Login as Blood Lab', async () => {
    await login('bloodLab');
  })) passed++; else failed++;

  if (await test('Get Admin Profile', async () => {
    const token = tokens.admin;
    await axios.get(`${API_BASE}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // ADMIN TESTS
  console.log('\n📌 ADMIN MODULE\n');

  if (await test('Get Admin Dashboard Stats', async () => {
    const token = tokens.admin;
    await axios.get(`${API_BASE}/admin/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get All Facilities', async () => {
    const token = tokens.admin;
    await axios.get(`${API_BASE}/admin/facilities`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get All Donors', async () => {
    const token = tokens.admin;
    await axios.get(`${API_BASE}/admin/donors`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // DONOR TESTS
  console.log('\n📌 DONOR MODULE\n');

  if (await test('Get Donor Profile', async () => {
    const token = tokens.donor;
    await axios.get(`${API_BASE}/donor/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Donor Stats', async () => {
    const token = tokens.donor;
    await axios.get(`${API_BASE}/donor/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Donor Camps', async () => {
    const token = tokens.donor;
    await axios.get(`${API_BASE}/donor/camps`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Donor Donation History', async () => {
    const token = tokens.donor;
    await axios.get(`${API_BASE}/donor/history`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // FACILITY TESTS
  console.log('\n📌 FACILITY MODULE\n');

  if (await test('Get Facility Profile', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/facility/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Facility Dashboard', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/facility/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get All Blood Labs', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/facility/labs`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // HOSPITAL TESTS
  console.log('\n📌 HOSPITAL MODULE\n');

  if (await test('Get Hospital Dashboard', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/hospital/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Hospital Blood Requests', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/hospital/blood/requests`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Hospital Blood Stock', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/hospital/blood/stock`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Hospital History', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/hospital/history`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get All Donors (Hospital View)', async () => {
    const token = tokens.hospital;
    await axios.get(`${API_BASE}/hospital/donors`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // BLOOD LAB TESTS
  console.log('\n📌 BLOOD LAB MODULE\n');

  if (await test('Get Blood Lab Dashboard', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Blood Lab Camps', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/camps`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Blood Lab History', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/history`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Blood Lab Stock', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/blood/stock`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get Blood Lab Requests', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/blood/requests`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  if (await test('Get All Blood Labs', async () => {
    const token = tokens.bloodLab;
    await axios.get(`${API_BASE}/blood-lab/labs`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  })) passed++; else failed++;

  // SUMMARY
  console.log('\n═══════════════════════════════════════════════════');
  console.log(`\n📊 TEST RESULTS\n`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📈 Success Rate: ${(passed / (passed + failed) * 100).toFixed(1)}%\n`);

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Test suite error:', err.message);
  process.exit(1);
});

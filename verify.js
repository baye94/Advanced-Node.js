const email = 'verify' + Date.now() + '@example.com';
const password = 'password123';
const baseUrl = 'http://localhost:3000/api/v1';

async function runOps() {
  try {
    console.log('1. Signing up user...');
    let res = await fetch(`${baseUrl}/users/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Verify User',
        email,
        password,
        passwordConfirm: password
      })
    });

    let data = await res.json();
    if (data.status !== 'success') {
       console.log('Signup failed, trying login...', data);
       res = await fetch(`${baseUrl}/users/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
       });
       data = await res.json();
    }

    if (data.status !== 'success') {
      throw new Error(`Auth failed: ${JSON.stringify(data)}`);
    }

    const token = data.token;
    console.log('Auth successful, token received.');

    console.log('2. Creating Task...');
    res = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        description: 'Test Task from Script'
      })
    });
    data = await res.json();
    console.log('Create Task Response:', data.status);
    const taskId = data.data.task._id;

    console.log('3. Getting Tasks...');
    res = await fetch(`${baseUrl}/tasks`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    data = await res.json();
    console.log(`Tasks found: ${data.results}`);

    console.log('4. Deleting Task...');
    res = await fetch(`${baseUrl}/tasks/${taskId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('Delete status:', res.status);

    console.log('5. Verifying Deletion...');
    res = await fetch(`${baseUrl}/tasks`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    data = await res.json();
    console.log(`Tasks found after delete: ${data.results}`);

    console.log('VERIFICATION COMPLETE');

  } catch (err) {
    console.error('Verification Failed:', err);
  }
}

runOps();

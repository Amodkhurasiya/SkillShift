const http = require('http');

function postRequest(path, data) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
            resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (error) => reject(error));
    req.write(data);
    req.end();
  });
}

async function verify() {
  console.log('--- API Verification Started ---');
  
  // 1. Test Signup
  console.log('\nTesting Signup...');
  const signupData = JSON.stringify({
    name: 'Test User',
    email: 'test' + Date.now() + '@example.com',
    password: 'password123'
  });
  
  try {
      const signupRes = await postRequest('/api/auth/signup', signupData);
      console.log('Signup Status:', signupRes.status);
      if (signupRes.status === 200 && signupRes.data.token) {
          console.log('✅ Signup Success: Token received');
          
          // 2. Test Signin
          console.log('\nTesting Signin...');
           const signinData = JSON.stringify({
            email: JSON.parse(signupData).email,
            password: 'password123'
          });
          const signinRes = await postRequest('/api/auth/signin', signinData);
          console.log('Signin Status:', signinRes.status);
          
          if (signinRes.status === 200 && signinRes.data.token) {
              console.log('✅ Signin Success: Token received');
          } else {
              console.log('❌ Signin Failed:', signinRes.data);
          }

      } else {
          console.log('❌ Signup Failed:', signupRes.data);
      }
  } catch (err) {
      console.error('Request Error:', err.message);
      console.log('Check if server is running on port 5000');
  }
}

// Wait a bit for server to start
setTimeout(verify, 3000);

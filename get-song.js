export async function handler(event) {
  const { genre, niche } = event.queryStringParameters;
  
  // 1. Get Token using Netlify's hidden Environment Variables
  const auth = Buffer.from(94c02d8d3cd64c1cb1c2727c24b408b1:${d450c0e9c77c47f5bba269d6aeae5865}`).toString('base64');
  
  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials'
  });
  
  const { access_token } = await tokenRes.json();

  // 2. Get Recommendation
  const songRes = await fetch(`https://api.spotify.com/v1/recommendations?seed_genres=${genre}&target_popularity=${niche}&limit=1`, {
    headers: { 'Authorization': `Bearer ${access_token}` }
  });
  
  const data = await songRes.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
}

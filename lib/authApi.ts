const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

export type SignupPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  address: string;
};

export type SigninPayload = {
  phone: string;
  password: string;
};

export async function signup(payload: SignupPayload) {
  const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {

    const text = await res.text();
    throw new Error(text || `Signup failed with status ${res.status}`);
  }


  return res.json();
}

export async function signin(payload: SigninPayload) {
  const res = await fetch(`${API_BASE_URL}/api/auth/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Signin failed with status ${res.status}`);
  }


  return res.json();
}

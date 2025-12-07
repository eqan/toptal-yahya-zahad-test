import { NextRequest, NextResponse } from 'next/server';

const API_KEY = process.env.API_KEY || 'dev-api-key-12345';

export interface AuthResult {
  authenticated: boolean;
  error?: NextResponse;
}

export function validateApiKey(request: NextRequest): AuthResult {
  const apiKey = request.headers.get('x-api-key');

  if (!apiKey) {
    return {
      authenticated: false,
      error: NextResponse.json(
        { error: 'Missing API key. Please provide x-api-key header.' },
        { status: 401 }
      ),
    };
  }

  if (apiKey !== API_KEY) {
    return {
      authenticated: false,
      error: NextResponse.json(
        { error: 'Invalid API key.' },
        { status: 403 }
      ),
    };
  }

  return { authenticated: true };
}


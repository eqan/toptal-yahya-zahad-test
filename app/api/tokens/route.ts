import { NextRequest, NextResponse } from 'next/server';
import { getDataSource } from '@/src/lib/database/data-source';
import { Token } from '@/src/features/tokens/domain/token.entity';
import { TokenRepository } from '@/src/features/tokens/infrastructure/token.repository';
import { TokenService } from '@/src/features/tokens/application/token.service';
import { createTokenSchema, getUserTokensSchema } from '@/src/features/tokens/domain/token.validation';
import { validateApiKey } from '@/src/lib/auth/api-key';
import { ZodError } from 'zod';

export async function POST(request: NextRequest) {
  // Authenticate request
  const authResult = validateApiKey(request);
  if (!authResult.authenticated) {
    return authResult.error;
  }

  try {
    const body = await request.json();
    
    // Validate input
    const validatedData = createTokenSchema.parse(body);

    // Initialize database and service
    const dataSource = await getDataSource();
    const tokenRepository = new TokenRepository(dataSource.getRepository(Token));
    const tokenService = new TokenService(tokenRepository);

    // Create token
    const token = await tokenService.createToken(validatedData);

    return NextResponse.json(token, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: error.issues.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          }))
        },
        { status: 400 }
      );
    }

    console.error('Error creating token:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Authenticate request
  const authResult = validateApiKey(request);
  if (!authResult.authenticated) {
    return authResult.error;
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    // Validate input
    const validatedData = getUserTokensSchema.parse({ userId });

    // Initialize database and service
    const dataSource = await getDataSource();
    const tokenRepository = new TokenRepository(dataSource.getRepository(Token));
    const tokenService = new TokenService(tokenRepository);

    // Get non-expired tokens
    const tokens = await tokenService.getNonExpiredTokens(validatedData.userId);

    return NextResponse.json(tokens, { status: 200 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: error.issues.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          }))
        },
        { status: 400 }
      );
    }

    console.error('Error fetching tokens:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}


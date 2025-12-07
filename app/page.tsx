'use client';

import { useState } from 'react';

interface Token {
  id: string;
  userId: string;
  scopes: string[];
  createdAt: string;
  expiresAt: string;
  token: string;
}

export default function Home() {
  const [userId, setUserId] = useState('');
  const [scopes, setScopes] = useState('');
  const [expiresInMinutes, setExpiresInMinutes] = useState('60');
  const [apiKey, setApiKey] = useState('dev-api-key-12345');
  const [createdToken, setCreatedToken] = useState<Token | null>(null);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreateToken = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
        },
        body: JSON.stringify({
          userId,
          scopes: scopes.split(',').map(s => s.trim()).filter(s => s),
          expiresInMinutes: parseInt(expiresInMinutes),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to create token');
        return;
      }

      setCreatedToken(data);
      setUserId('');
      setScopes('');
      setExpiresInMinutes('60');
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleFetchTokens = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`/api/tokens?userId=${encodeURIComponent(userId)}`, {
        headers: {
          'x-api-key': apiKey,
        },
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to fetch tokens');
        return;
      }

      setTokens(data);
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Token Management System</h1>

        <div className="mb-6 bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <label className="block text-sm font-medium text-blue-900 mb-2">
            API Key (required for authentication)
          </label>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm text-gray-900 bg-white"
            placeholder="Enter your API key"
          />
          <p className="mt-2 text-xs text-blue-700">
            Default dev key: dev-api-key-12345
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Create Token</h2>
            <form onSubmit={handleCreateToken} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User ID
                </label>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter user ID"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scopes (comma-separated)
                </label>
                <input
                  type="text"
                  value={scopes}
                  onChange={(e) => setScopes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                  placeholder="read, write"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expires In (minutes)
                </label>
                <input
                  type="number"
                  value={expiresInMinutes}
                  onChange={(e) => setExpiresInMinutes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                  min="1"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Token'}
              </button>
            </form>

            {createdToken && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
                <h3 className="font-semibold text-green-900 mb-2">Token Created!</h3>
                <div className="text-sm space-y-1">
                  <p><strong>ID:</strong> {createdToken.id}</p>
                  <p><strong>Token:</strong> <code className="bg-gray-100 px-1 break-all">{createdToken.token}</code></p>
                  <p><strong>Expires:</strong> {new Date(createdToken.expiresAt).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">List Tokens</h2>
            <form onSubmit={handleFetchTokens} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User ID
                </label>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                  placeholder="Enter user ID"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? 'Fetching...' : 'Fetch Tokens'}
              </button>
            </form>

            {tokens.length > 0 && (
              <div className="mt-6 space-y-3">
                <h3 className="font-semibold">Active Tokens ({tokens.length})</h3>
                {tokens.map((token) => (
                  <div key={token.id} className="p-3 bg-gray-50 border border-gray-200 rounded text-sm">
                    <p><strong>ID:</strong> {token.id}</p>
                    <p><strong>Scopes:</strong> {token.scopes.join(', ')}</p>
                    <p><strong>Expires:</strong> {new Date(token.expiresAt).toLocaleString()}</p>
                    <p className="mt-1"><strong>Token:</strong> <code className="bg-white px-1 text-xs break-all">{token.token}</code></p>
                  </div>
                ))}
              </div>
            )}

            {tokens.length === 0 && !loading && (
              <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded text-center text-gray-500">
                No active tokens found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

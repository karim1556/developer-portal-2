"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Check } from "lucide-react"

export function ApiContent() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const curlExample = `curl -X POST https://api.example.com/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "user@example.com",
    "password": "your_password"
  }'`

  const pythonExample = `import requests

url = "https://api.example.com/auth/login"
payload = {
    "email": "user@example.com",
    "password": "your_password"
}

response = requests.post(url, json=payload)
data = response.json()
print(data)`

  const responseExample = `{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 3600
  }
}`

  return (
    <div className="py-6 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
        <span>API</span>
        <span>/</span>
        <span>Authentication</span>
        <span>/</span>
        <span className="text-foreground">Login User</span>
      </nav>

      {/* Endpoint Header */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center space-x-3">
          <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400">POST</Badge>
          <code className="text-lg font-mono bg-muted px-3 py-1 rounded">/auth/login</code>
        </div>
        <h1 className="text-4xl font-bold">Login User</h1>
        <p className="text-xl text-muted-foreground">
          Authenticate a user with email and password to receive an access token.
        </p>
      </div>

      {/* Request Details */}
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Request Body</CardTitle>
            <CardDescription>Send a JSON object with the user's credentials.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="font-medium">Parameter</div>
                <div className="font-medium">Type</div>
                <div className="font-medium">Description</div>

                <div className="font-mono">email</div>
                <div>string</div>
                <div>User's email address (required)</div>

                <div className="font-mono">password</div>
                <div>string</div>
                <div>User's password (required)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Response</CardTitle>
            <CardDescription>Returns user information and authentication token on success.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="font-medium">Field</div>
                <div className="font-medium">Type</div>
                <div className="font-medium">Description</div>

                <div className="font-mono">success</div>
                <div>boolean</div>
                <div>Indicates if the request was successful</div>

                <div className="font-mono">data.user</div>
                <div>object</div>
                <div>User information object</div>

                <div className="font-mono">data.token</div>
                <div>string</div>
                <div>JWT access token</div>

                <div className="font-mono">data.expires_in</div>
                <div>number</div>
                <div>Token expiration time in seconds</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Examples */}
        <Card>
          <CardHeader>
            <CardTitle>Code Examples</CardTitle>
            <CardDescription>Try out the API with these code examples.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="curl" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="curl">cURL</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
                <TabsTrigger value="response">Response</TabsTrigger>
              </TabsList>

              <TabsContent value="curl" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{curlExample}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(curlExample, "curl")}
                  >
                    {copiedCode === "curl" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="python" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{pythonExample}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(pythonExample, "python")}
                  >
                    {copiedCode === "python" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="response" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{responseExample}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(responseExample, "response")}
                  >
                    {copiedCode === "response" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Error Responses */}
        <Card>
          <CardHeader>
            <CardTitle>Error Responses</CardTitle>
            <CardDescription>Common error responses you might encounter.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="font-medium">Status Code</div>
                <div className="font-medium">Error</div>
                <div className="font-medium">Description</div>

                <div className="font-mono">400</div>
                <div>Bad Request</div>
                <div>Missing or invalid parameters</div>

                <div className="font-mono">401</div>
                <div>Unauthorized</div>
                <div>Invalid credentials</div>

                <div className="font-mono">429</div>
                <div>Too Many Requests</div>
                <div>Rate limit exceeded</div>

                <div className="font-mono">500</div>
                <div>Internal Server Error</div>
                <div>Server error occurred</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

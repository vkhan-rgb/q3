import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Code, User, QrCode, BarChart3, Key, Bell, Shield, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/contexts/language-provider";

const generateApiCategories = (token: string | null, t: (key: string) => string) => [
  {
    id: "user-auth",
    title: `👤 ${t('docs.user_auth.title')}`,
    icon: User,
    description: t('docs.user_auth.description'),
    endpoints: [
      {
        method: "POST",
        path: "/api/auth/register",
        description: t('docs.endpoints.register'),
        curl: `curl -X POST "${window.location.origin}/api/auth/register" \\
  -H "Content-Type: application/json" \\
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'`,
      },
      {
        method: "POST",
        path: "/api/auth/login",
        description: t('docs.endpoints.login'),
        curl: `curl -X POST "${window.location.origin}/api/auth/login" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'`,
      },
      {
        method: "GET",
        path: "/api/auth/me",
        description: t('docs.endpoints.me'),
        curl: `curl -X GET "${window.location.origin}/api/auth/me" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "PUT",
        path: "/api/auth/profile",
        description: t('docs.endpoints.profile'),
        curl: `curl -X PUT "${window.location.origin}/api/auth/profile" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "fullName": "John Updated",
    "email": "john.updated@example.com"
  }'`,
      },
      {
        method: "PUT",
        path: "/api/auth/change-password",
        description: t('docs.endpoints.change_password'),
        curl: `curl -X PUT "${window.location.origin}/api/auth/change-password" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "currentPassword": "oldpassword",
    "newPassword": "newpassword123"
  }'`,
      },
      {
        method: "POST",
        path: "/api/auth/logout",
        description: t('docs.endpoints.logout'),
        curl: `curl -X POST "${window.location.origin}/api/auth/logout" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      }
    ]
  },
  {
    id: "qr-management",
    title: `🎯 ${t('docs.qr_management.title')}`,
    icon: QrCode,
    description: t('docs.qr_management.description'),
    endpoints: [
      {
        method: "GET",
        path: "/api/qr-codes",
        description: t('docs.endpoints.get_qr_codes'),
        curl: `curl -X GET "${window.location.origin}/api/qr-codes" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "POST",
        path: "/api/qr-codes",
        description: t('docs.endpoints.create_qr_code'),
        curl: `curl -X POST "${window.location.origin}/api/qr-codes" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "name": "My Styled QR Code",
    "destinationUrl": "https://example.com",
    "category": "marketing",
    "dotsColor": "#2563eb",
    "dotsType": "rounded",
    "backgroundColorSolid": "#ffffff",
    "cornerSquareColor": "#1e40af",
    "cornerSquareType": "extra-rounded",
    "logoSize": 40,
    "errorCorrectionLevel": "M"
  }'`,
      },
      {
        method: "PUT",
        path: "/api/qr-codes/:id",
        description: t('docs.endpoints.update_qr_code'),
        curl: `curl -X PUT "${window.location.origin}/api/qr-codes/QR_CODE_ID" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "name": "Updated QR Code",
    "destinationUrl": "https://new-url.com",
    "dotsColor": "#ef4444"
  }'`,
      },
      {
        method: "PATCH",
        path: "/api/qr-codes/:id",
        description: t('docs.endpoints.patch_qr_code'),
        curl: `curl -X PATCH "${window.location.origin}/api/qr-codes/QR_CODE_ID" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "name": "New Name Only"
  }'`,
      },
      {
        method: "DELETE",
        path: "/api/qr-codes/:id",
        description: t('docs.endpoints.delete_qr_code'),
        curl: `curl -X DELETE "${window.location.origin}/api/qr-codes/QR_CODE_ID" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/qr/:shortCode",
        description: t('docs.endpoints.qr_redirect'),
        curl: `curl -X GET "${window.location.origin}/qr/SHORT_CODE"`,
      }
    ]
  },
  {
    id: "analytics",
    title: `📊 ${t('docs.analytics.title')}`,
    icon: BarChart3,
    description: t('docs.analytics.description'),
    endpoints: [
      {
        method: "GET",
        path: "/api/analytics/dashboard",
        description: t('docs.endpoints.dashboard'),
        curl: `curl -X GET "${window.location.origin}/api/analytics/dashboard" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/analytics/charts/:timeRange",
        description: t('docs.endpoints.charts'),
        curl: `curl -X GET "${window.location.origin}/api/analytics/charts/30d" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/analytics/qr-code/:id",
        description: t('docs.endpoints.qr_analytics'),
        curl: `curl -X GET "${window.location.origin}/api/analytics/qr-code/QR_CODE_ID" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/analytics/scans/:timeRange",
        description: t('docs.endpoints.scans'),
        curl: `curl -X GET "${window.location.origin}/api/analytics/scans/7d?page=1&limit=50" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      }
    ]
  },
  {
    id: "activation-keys",
    title: `🔑 ${t('docs.activation_keys.title')}`,
    icon: Key,
    description: t('docs.activation_keys.description'),
    endpoints: [
      {
        method: "POST",
        path: "/api/activation-keys/use",
        description: t('docs.endpoints.use_key'),
        curl: `curl -X POST "${window.location.origin}/api/activation-keys/use" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "keyCode": "ABCD-1234-EFGH-5678"
  }'`,
      }
    ]
  },
  {
    id: "notifications",
    title: `📬 ${t('docs.notifications.title')}`,
    icon: Bell,
    description: t('docs.notifications.description'),
    endpoints: [
      {
        method: "GET",
        path: "/api/notifications",
        description: t('docs.endpoints.get_notifications'),
        curl: `curl -X GET "${window.location.origin}/api/notifications" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "POST",
        path: "/api/notifications/:id/read",
        description: t('docs.endpoints.read_notification'),
        curl: `curl -X POST "${window.location.origin}/api/notifications/NOTIFICATION_ID/read" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "POST",
        path: "/api/notifications/read-all",
        description: t('docs.endpoints.read_all_notifications'),
        curl: `curl -X POST "${window.location.origin}/api/notifications/read-all" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      }
    ]
  },
  {
    id: "admin-panel",
    title: `🛡️ ${t('docs.admin_panel.title')}`,
    icon: Shield,
    description: t('docs.admin_panel.description'),
    note: t('docs.admin_panel.note'),
    endpoints: [
      {
        method: "GET",
        path: "/api/admin/users",
        description: t('docs.endpoints.admin_users'),
        curl: `curl -X GET "${window.location.origin}/api/admin/users" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "PUT",
        path: "/api/admin/users/:userId",
        description: t('docs.endpoints.admin_update_user'),
        curl: `curl -X PUT "${window.location.origin}/api/admin/users/USER_ID" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "fullName": "Updated Name",
    "role": "admin",
    "qrCodeQuota": 50
  }'`,
      },
      {
        method: "DELETE",
        path: "/api/admin/users/:userId",
        description: t('docs.endpoints.admin_delete_user'),
        curl: `curl -X DELETE "${window.location.origin}/api/admin/users/USER_ID" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "POST",
        path: "/api/admin/users/:userId/reset-password",
        description: t('docs.endpoints.admin_reset_password'),
        curl: `curl -X POST "${window.location.origin}/api/admin/users/USER_ID/reset-password" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/admin/activation-keys",
        description: t('docs.endpoints.admin_get_keys'),
        curl: `curl -X GET "${window.location.origin}/api/admin/activation-keys" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "POST",
        path: "/api/admin/activation-keys",
        description: t('docs.endpoints.admin_create_key'),
        curl: `curl -X POST "${window.location.origin}/api/admin/activation-keys" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "qrCodeQuantity": 25,
    "expiresAt": "2024-12-31T23:59:59Z"
  }'`,
      },
      {
        method: "POST",
        path: "/api/admin/notifications",
        description: t('docs.endpoints.admin_create_notification'),
        curl: `curl -X POST "${window.location.origin}/api/admin/notifications" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}" \\
  -d '{
    "title": "System Maintenance",
    "message": "Scheduled maintenance tonight",
    "type": "warning",
    "isGlobal": true
  }'`,
      },
      {
        method: "DELETE",
        path: "/api/admin/notifications/:id",
        description: t('docs.endpoints.admin_delete_notification'),
        curl: `curl -X DELETE "${window.location.origin}/api/admin/notifications/NOTIFICATION_ID" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/admin/stats",
        description: t('docs.endpoints.admin_stats'),
        curl: `curl -X GET "${window.location.origin}/api/admin/stats" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      }
    ]
  },
  {
    id: "admin-monitoring",
    title: `🚀 ${t('docs.admin_monitoring.title')}`,
    icon: AlertTriangle,
    description: t('docs.admin_monitoring.description'),
    note: t('docs.admin_monitoring.note'),
    endpoints: [
      {
        method: "GET",
        path: "/api/admin/activity-logs",
        description: t('docs.endpoints.admin_activity_logs'),
        curl: `curl -X GET "${window.location.origin}/api/admin/activity-logs?limit=100" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/admin/sessions",
        description: t('docs.endpoints.admin_sessions'),
        curl: `curl -X GET "${window.location.origin}/api/admin/sessions" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      },
      {
        method: "GET",
        path: "/api/admin/admin-stats",
        description: t('docs.endpoints.admin_admin_stats'),
        curl: `curl -X GET "${window.location.origin}/api/admin/admin-stats" \\
  -H "Authorization: Bearer ${token || 'YOUR_TOKEN'}"`,
      }
    ]
  }
];

export default function APIDocs() {
  const { toast } = useToast();
  const { token } = useAuth();
  const { t } = useLanguage();
  
  // Get the actual JWT token from localStorage as backup
  const actualToken = token || localStorage.getItem('token') || 'YOUR_JWT_TOKEN';


  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: t('docs.copied'),
      description: t('docs.curl_copied'),
    });
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "POST":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "PUT":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "PATCH":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "DELETE":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  return (
    <div className="h-full flex flex-col">
      <Header 
        title={t("docs.title")} 
        description={t("docs.description")} 
      />
      
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-5xl">
          {/* Authentication Info */}
          <Card id="authentication" className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="w-5 h-5" />
                <span>🔐 {t('docs.auth.title')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t('docs.auth.description')}
              </p>
              <div className="bg-muted rounded-lg p-4 mb-4 overflow-x-auto">
                <code className="text-sm break-all whitespace-pre-wrap">Authorization: Bearer {actualToken}</code>
              </div>
              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>{t('docs.auth.note')}</strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* API Categories */}
          <div className="space-y-8">
            {generateApiCategories(actualToken, t).map((category, categoryIndex) => {
              return (
              <Card key={categoryIndex} id={category.id} className="overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="flex items-center space-x-3">
                    <category.icon className="w-6 h-6 text-primary" />
                    <span>{category.title}</span>
                  </CardTitle>
                  <p className="text-muted-foreground">{category.description}</p>
                  {category.note && (
                    <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mt-2">
                      <p className="text-sm text-amber-800 dark:text-amber-200">
                        <strong>{category.note}</strong>
                      </p>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-0">
                    {category.endpoints.map((endpoint, endpointIndex) => (
                      <div key={endpointIndex} className="border-b last:border-b-0 p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Badge className={getMethodColor(endpoint.method)}>
                              {endpoint.method}
                            </Badge>
                            <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                              {endpoint.path}
                            </code>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(endpoint.curl)}
                            data-testid={`copy-curl-${categoryIndex}-${endpointIndex}`}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="text-muted-foreground mb-4">{endpoint.description}</p>
                        <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 rounded-lg p-4 overflow-x-auto">
                          <pre className="text-sm whitespace-pre-wrap break-all">
                            <code className="break-all">{endpoint.curl}</code>
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>

          {/* QR Code Styling Guide */}
          <Card id="qr-styling" className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <QrCode className="w-5 h-5" />
                <span>🎨 {t('docs.qr_styling.title')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.qr_styling.dot_types')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code>square</code> - Standard square dots</li>
                    <li><code>rounded</code> - Rounded corner dots</li>
                    <li><code>classy</code> - Elegant rectangular style</li>
                    <li><code>classy-rounded</code> - Elegant with rounded corners</li>
                    <li><code>extra-rounded</code> - Maximum rounding</li>
                    <li><code>dots</code> - Circular dots</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.qr_styling.corner_types')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code>square</code> - Standard square corners</li>
                    <li><code>extra-rounded</code> - Heavily rounded corners</li>
                    <li><code>dot</code> - Circular corner squares</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.qr_styling.error_levels')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code>L</code> - Low (~7% recovery)</li>
                    <li><code>M</code> - Medium (~15% recovery) - Default</li>
                    <li><code>Q</code> - Quartile (~25% recovery)</li>
                    <li><code>H</code> - High (~30% recovery)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.qr_styling.gradient_types')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code>linear</code> - Linear gradient</li>
                    <li><code>radial</code> - Radial gradient</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Response Format */}
          <Card id="error-responses" className="mt-8">
            <CardHeader>
              <CardTitle>📝 {t('docs.error_responses.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t('docs.error_responses.description')}
              </p>
              <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 rounded-lg p-4 mb-6">
                <pre className="text-sm">
                  <code>{`// Success Response
{
  "user": { ... },
  "message": "Success"
}

// Error Response
{
  "message": "Human-readable error description",
  "error": "Additional technical details"
}`}</code>
                </pre>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.error_responses.status_codes')}</h4>
                  <ul className="text-sm space-y-1">
                    <li><Badge variant="outline" className="text-green-600">200</Badge> Success</li>
                    <li><Badge variant="outline" className="text-yellow-600">400</Badge> Bad Request / Validation Error</li>
                    <li><Badge variant="outline" className="text-red-600">401</Badge> Unauthorized (missing/invalid token)</li>
                    <li><Badge variant="outline" className="text-red-600">403</Badge> Forbidden (insufficient permissions)</li>
                    <li><Badge variant="outline" className="text-red-600">404</Badge> Not Found</li>
                    <li><Badge variant="outline" className="text-red-600">500</Badge> Internal Server Error</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('docs.error_responses.security_features')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• JWT token-based authentication</li>
                    <li>• Role-based access control</li>
                    <li>• Admin activity logging</li>
                    <li>• Session management</li>
                    <li>• Input validation & sanitization</li>
                    <li>• Ownership verification</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
    </div>
  );
}

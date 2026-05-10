import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Rocket } from "lucide-react"

interface SessionData {
  id?: string
  session_id?: string
  username?: string
  password?: string
  remote_addr?: string
  phishlet?: string
  landing_url?: string
  useragent?: string
  create_time?: number
  update_time?: number
  tokens?: Record<string, any>
  custom?: Record<string, any>
}

interface GeoInfo {
  country: string
  countryCode: string
  flag: string
}

interface SessionItemProps {
  session: SessionData
  index: number
  isExpanded: boolean
  toggleSession: (sessionId: string) => void
  geoInfo?: GeoInfo
  copyToClipboard: (text: string, buttonId: string) => void
  launchBrowser: (sessionId: string) => void
  copySingleSessionCookiesAsJson: (session: SessionData) => void
  copySingleSessionCookiesAsText: (session: SessionData) => void
  copySingleSessionCookiesAsScript: (session: SessionData) => void
  downloadSingleSessionCookiesAsJson: (session: SessionData) => void
  downloadSingleSessionCookiesAsText: (session: SessionData) => void
  downloadSingleSessionCookiesAsScript: (session: SessionData) => void
}

export function SessionItem({
  session,
  index,
  isExpanded,
  toggleSession,
  geoInfo,
  copyToClipboard,
  launchBrowser,
  copySingleSessionCookiesAsJson,
  copySingleSessionCookiesAsText,
  copySingleSessionCookiesAsScript,
  downloadSingleSessionCookiesAsJson,
  downloadSingleSessionCookiesAsText,
  downloadSingleSessionCookiesAsScript,
}: SessionItemProps) {
  const sessionId = session.id || session.session_id || `session-${index}`
  const hasCredentials = !!(session.username && session.password)

  return (
    <div className="hover:bg-gray-50">
      <div className="p-6 cursor-pointer flex items-center gap-4" onClick={() => toggleSession(sessionId)}>
        <div className={`w-3 h-3 rounded-full ${hasCredentials ? "bg-red-500" : "bg-gray-400"}`} />
        <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">Session ID</div>
            <div className="font-medium text-sm">{sessionId}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">Phishlet</div>
            <div className="font-medium text-sm">{session.phishlet || "N/A"}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">Credentials</div>
            <div className={`font-medium text-sm ${hasCredentials ? "text-red-600" : ""}`}>
              {hasCredentials ? `${session.username}:${session.password}` : "None captured"}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">IP Address</div>
            <div className="font-medium text-sm">
              {geoInfo && <span className="mr-2">{geoInfo.flag}</span>}
              {session.remote_addr || "N/A"}
              {geoInfo && geoInfo.country !== "Unknown" && (
                <span className="text-gray-500"> ({geoInfo.country})</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">Created</div>
            <div className="font-medium text-sm">
              {session.create_time ? new Date(session.create_time * 1000).toLocaleString() : "N/A"}
            </div>
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-end pt-4">
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                launchBrowser(sessionId)
              }}
            >
              <Rocket className="w-4 h-4 mr-2" />
              Launch Browser
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Session Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <strong>Session ID:</strong> {session.session_id || "N/A"}
                </div>
                <div className="text-sm">
                  <strong>Landing URL:</strong> {session.landing_url || "N/A"}
                </div>
                <div className="text-sm">
                  <strong>Created:</strong>{" "}
                  {session.create_time ? new Date(session.create_time * 1000).toLocaleString() : "N/A"}
                </div>
                <div className="text-sm">
                  <strong>Updated:</strong>{" "}
                  {session.update_time ? new Date(session.update_time * 1000).toLocaleString() : "N/A"}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Client Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <strong>IP Address:</strong> {session.remote_addr || "N/A"}
                  {geoInfo && geoInfo.country !== "Unknown" && (
                    <span className="text-gray-500"> ({geoInfo.country})</span>
                  )}
                </div>
                <div className="text-sm">
                  <strong>User Agent:</strong> {session.useragent || "N/A"}
                </div>
              </CardContent>
            </Card>
            {hasCredentials && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Captured Credentials</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <strong>Username:</strong>
                      <span className="text-red-600 ml-2">{session.username}</span>
                    </div>
                    <Button
                      id={`copy-username-${sessionId}`}
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        copyToClipboard(session.username || "", `copy-username-${sessionId}`)
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <strong>Password:</strong>
                      <span className="text-red-600 ml-2">{session.password}</span>
                    </div>
                    <Button
                      id={`copy-password-${sessionId}`}
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        copyToClipboard(session.password || "", `copy-password-${sessionId}`)
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {session.tokens && Object.keys(session.tokens).length > 0 && (
              <Card className="lg:col-span-2 xl:col-span-3">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Captured Tokens</CardTitle>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        id={`copy-cookies-json-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          copySingleSessionCookiesAsJson(session)
                        }}
                      >
                        Copy as JSON
                      </Button>
                      <Button
                        id={`download-cookies-json-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          downloadSingleSessionCookiesAsJson(session)
                        }}
                      >
                        Download JSON
                      </Button>
                      <Button
                        id={`copy-cookies-text-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          copySingleSessionCookiesAsText(session)
                        }}
                      >
                        Copy as Text
                      </Button>
                      <Button
                        id={`download-cookies-text-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          downloadSingleSessionCookiesAsText(session)
                        }}
                      >
                        Download Text
                      </Button>
                      <Button
                        id={`copy-cookies-script-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          copySingleSessionCookiesAsScript(session)
                        }}
                      >
                        Copy as Script
                      </Button>
                      <Button
                        id={`download-cookies-script-${sessionId}`}
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          downloadSingleSessionCookiesAsScript(session)
                        }}
                      >
                        Download Script
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(session.tokens).map(([key, value]) => {
                    const tokenValue = typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)
                    const tokenId = `token-${sessionId}-${key}`
                    return (
                      <div key={key} className="bg-yellow-50 border border-yellow-200 rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <strong className="text-sm">{key}:</strong>
                          <Button
                            id={`copy-${tokenId}`}
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              copyToClipboard(tokenValue, `copy-${tokenId}`)
                            }}
                          >
                            Copy
                          </Button>
                        </div>
                        <pre className="text-xs font-mono bg-white p-2 rounded border overflow-x-auto">
                          {tokenValue}
                        </pre>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            )}
            {session.custom && Object.keys(session.custom).length > 0 && (
              <Card className="lg:col-span-2 xl:col-span-3">
                <CardHeader>
                  <CardTitle className="text-base">Custom Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="text-xs font-mono bg-gray-100 p-3 rounded overflow-x-auto">
                    {JSON.stringify(session.custom, null, 2)}
                  </pre>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
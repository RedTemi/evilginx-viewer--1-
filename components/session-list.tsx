import { Card, CardContent } from "@/components/ui/card"
import { SessionItem } from "./session-item"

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

interface SessionListProps {
  isBackendLoading: boolean
  isLoading: boolean
  sessions: SessionData[]
  filteredSessions: SessionData[]
  expandedSessions: Set<string>
  toggleSession: (sessionId: string) => void
  geoCache: Map<string, GeoInfo>
  copyToClipboard: (text: string, buttonId: string) => void
  launchBrowser: (sessionId: string) => void
  copySingleSessionCookiesAsJson: (session: SessionData) => void
  copySingleSessionCookiesAsText: (session: SessionData) => void
  copySingleSessionCookiesAsScript: (session: SessionData) => void
  downloadSingleSessionCookiesAsJson: (session: SessionData) => void
  downloadSingleSessionCookiesAsText: (session: SessionData) => void
  downloadSingleSessionCookiesAsScript: (session: SessionData) => void
}

export function SessionList({
  isBackendLoading,
  isLoading,
  sessions,
  filteredSessions,
  expandedSessions,
  toggleSession,
  geoCache,
  copyToClipboard,
  launchBrowser,
  copySingleSessionCookiesAsJson,
  copySingleSessionCookiesAsText,
  copySingleSessionCookiesAsScript,
  downloadSingleSessionCookiesAsJson,
  downloadSingleSessionCookiesAsText,
  downloadSingleSessionCookiesAsScript,
}: SessionListProps) {
  return (
    <Card>
      <CardContent className="p-0">
        {isBackendLoading ? (
          <div className="p-12 text-center text-gray-600">Loading stored sessions from server...</div>
        ) : isLoading ? (
          <div className="p-12 text-center text-gray-600">Loading and parsing files...</div>
        ) : filteredSessions.length === 0 ? (
          <div className="p-12 text-center text-gray-600">
            <h3 className="text-lg font-semibold mb-2">
              {sessions.length === 0 ? "No Data on Server" : "No Sessions Found"}
            </h3>
            <p>
              {sessions.length === 0
                ? "Please load a session data file to begin analysis"
                : "Try adjusting your search criteria or filters"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredSessions.map((session, index) => {
              const sessionId = session.id || session.session_id || `session-${index}`
              const isExpanded = expandedSessions.has(sessionId)
              const geoInfo = geoCache.get(session.remote_addr || "")

              return (
                <SessionItem
                  key={sessionId}
                  session={session}
                  index={index}
                  isExpanded={isExpanded}
                  toggleSession={toggleSession}
                  geoInfo={geoInfo}
                  copyToClipboard={copyToClipboard}
                  launchBrowser={launchBrowser}
                  copySingleSessionCookiesAsJson={copySingleSessionCookiesAsJson}
                  copySingleSessionCookiesAsText={copySingleSessionCookiesAsText}
                  copySingleSessionCookiesAsScript={copySingleSessionCookiesAsScript}
                  downloadSingleSessionCookiesAsJson={downloadSingleSessionCookiesAsJson}
                  downloadSingleSessionCookiesAsText={downloadSingleSessionCookiesAsText}
                  downloadSingleSessionCookiesAsScript={downloadSingleSessionCookiesAsScript}
                />
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
import { Card, CardContent } from "@/components/ui/card"

interface SessionStatsProps {
  stats: {
    total: number
    withCredentials: number
    uniqueIPs: number
    uniquePhishlets: number
  }
  filterCredentials: boolean
  setFilterCredentials: (checked: boolean) => void
}

export function SessionStats({ stats, filterCredentials, setFilterCredentials }: SessionStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="text-3xl font-bold">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Sessions</div>
        </CardContent>
      </Card>
      <Card
        className={`cursor-pointer transition-colors ${
          filterCredentials ? "bg-red-50 border-red-200" : "hover:bg-gray-50"
        }`}
        onClick={() => setFilterCredentials(!filterCredentials)}
      >
        <CardContent className="p-6">
          <div className={`text-3xl font-bold ${filterCredentials ? "text-red-700" : "text-red-600"}`}>
            {stats.withCredentials}
          </div>
          <div className={`text-sm ${filterCredentials ? "text-red-700" : "text-gray-600"}`}>
            With Credentials {filterCredentials && "(Active Filter)"}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="text-3xl font-bold">{stats.uniqueIPs}</div>
          <div className="text-sm text-gray-600">Unique IPs</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="text-3xl font-bold">{stats.uniquePhishlets}</div>
          <div className="text-sm text-gray-600">Phishlets Used</div>
        </CardContent>
      </Card>
    </div>
  )
}
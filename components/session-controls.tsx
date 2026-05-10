import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, Download, Trash2 } from "lucide-react"

interface SessionControlsProps {
  onFileLoad: (event: React.ChangeEvent<HTMLInputElement>) => void
  filterCredentials: boolean
  setFilterCredentials: (checked: boolean) => void
  filterCookies: boolean
  setFilterCookies: (checked: boolean) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onExport: () => void
  onClear: () => void
  sessionsLength: number
  filteredLength: number
}

export function SessionControls({
  onFileLoad,
  filterCredentials,
  setFilterCredentials,
  filterCookies,
  setFilterCookies,
  searchQuery,
  setSearchQuery,
  onExport,
  onClear,
  sessionsLength,
  filteredLength,
}: SessionControlsProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative">
            <input
              type="file"
              id="fileInput"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".txt,.redis,.dump"
              multiple
              onChange={onFileLoad}
            />
            <Button className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Load & Replace Data
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="credentials"
                checked={filterCredentials}
                onCheckedChange={(checked) => setFilterCredentials(Boolean(checked))}
              />
              <label htmlFor="credentials" className="text-sm font-medium">
                Only with Credentials
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="cookies"
                checked={filterCookies}
                onCheckedChange={(checked) => setFilterCookies(Boolean(checked))}
              />
              <label htmlFor="cookies" className="text-sm font-medium">
                Only with Cookies/Tokens
              </label>
            </div>
          </div>

          <Input
            placeholder="Search sessions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 min-w-[300px]"
          />

          <Button onClick={onExport} disabled={filteredLength === 0} variant="outline">
            <Download className="w-4 h-4 mr-2" /> Export Filtered
          </Button>

          <Button onClick={onClear} disabled={sessionsLength === 0} variant="destructive">
            <Trash2 className="w-4 h-4 mr-2" /> Clear Server Data
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
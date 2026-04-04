'use client'

import { useState, useCallback } from 'react'
import { MapPin, Copy, RefreshCw, Clock, Map, Building2, ChevronRight, Sparkles, HomeIcon, Hash, Mail, MapPinned, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'
import { cityData, generateAddress, generateBengaliName, type GeneratedAddress } from '@/lib/address-data'

interface HistoryItem {
  id: number
  address: GeneratedAddress
  name: string
  timestamp: Date
}

export default function Home() {
  const [selectedCity, setSelectedCity] = useState('tarakeswar')
  const [selectedGender, setSelectedGender] = useState<'boy' | 'girl'>('boy')
  const [currentAddress, setCurrentAddress] = useState<GeneratedAddress | null>(null)
  const [currentName, setCurrentName] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [addressKey, setAddressKey] = useState(0)
  const { toast } = useToast()

  const city = cityData[selectedCity]

  const handleGenerate = useCallback(() => {
    setIsGenerating(true)

    setTimeout(() => {
      const newAddress = generateAddress(selectedCity)
      const newName = generateBengaliName(selectedGender)
      setCurrentAddress(newAddress)
      setCurrentName(newName)
      setAddressKey((prev) => prev + 1)
      setIsGenerating(false)

      const newHistoryItem: HistoryItem = {
        id: Date.now(),
        address: newAddress,
        name: newName,
        timestamp: new Date(),
      }
      setHistory((prev) => [newHistoryItem, ...prev].slice(0, 5))
    }, 300)
  }, [selectedCity, selectedGender])

  const handleCopyName = useCallback(async () => {
    if (!currentName) return
    try {
      await navigator.clipboard.writeText(currentName)
      toast({ title: 'Copied!', description: 'Name copied to clipboard.' })
    } catch {
      toast({ title: 'Failed to copy', variant: 'destructive' })
    }
  }, [currentName, toast])

  const handleCopy = useCallback(async () => {
    if (!currentAddress) return
    const text = currentName
      ? `${currentName}\n${currentAddress.fullAddress}`
      : currentAddress.fullAddress
    try {
      await navigator.clipboard.writeText(text)
      toast({ title: 'Copied to clipboard!', description: 'Address has been copied successfully.' })
    } catch {
      toast({ title: 'Failed to copy', variant: 'destructive' })
    }
  }, [currentAddress, currentName, toast])

  const handleCopyHistoryItem = useCallback(
    async (item: HistoryItem) => {
      const text = `${item.name}\n${item.address.fullAddress}`
      try {
        await navigator.clipboard.writeText(text)
        toast({ title: 'Copied to clipboard!', description: 'Address has been copied successfully.' })
      } catch {
        toast({ title: 'Failed to copy', variant: 'destructive' })
      }
    },
    [toast]
  )

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  const uniquePostOffices = new Set(city.villages.map(v => v.postOffice)).size

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 via-white to-orange-50/30">
      {/* Header */}
      <header className="border-b border-amber-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-md shadow-amber-200">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Random Address Generator
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Generate random valid residential addresses from West Bengal
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-orange-400/5 to-transparent" />
          <div className="relative flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8">
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-700 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                West Bengal Address Generator
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                Authentic Residential Addresses from{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                  Hooghly District
                </span>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-lg">
                Generate realistic random residential addresses from Tarakeswar, Champadanga,
                Arambagh, and Haripal regions of West Bengal with random Bengali names.
              </p>
            </div>
            <div className="w-full sm:w-80 h-44 sm:h-48 rounded-xl overflow-hidden shadow-lg shadow-amber-200/40 flex-shrink-0">
              <img
                src="/hero-illustration.png"
                alt="West Bengal Village Scene"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Selectors Row: City + Gender */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* City Selector */}
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
                    <Map className="w-4 h-4 text-amber-500" />
                    Select Region
                  </h3>
                  <p className="text-xs text-muted-foreground">Choose a city to generate addresses from</p>
                </div>
                <ToggleGroup
                  type="single"
                  value={selectedCity}
                  onValueChange={(value) => { if (value) setSelectedCity(value) }}
                  className="rounded-xl border-amber-200 bg-amber-50/50 overflow-hidden flex-wrap"
                >
                  {Object.entries(cityData).map(([key, data]) => (
                    <ToggleGroupItem
                      key={key}
                      value={key}
                      className="data-[state=on]:bg-gradient-to-r data-[state=on]:from-amber-500 data-[state=on]:to-orange-500 data-[state=on]:text-white data-[state=on]:shadow-sm px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200"
                    >
                      {data.emoji} {data.name}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>

          {/* Gender Selector */}
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-amber-500" />
                    Select Gender for Name
                  </h3>
                  <p className="text-xs text-muted-foreground">Choose to generate a Bengali boy or girl name</p>
                </div>
                <ToggleGroup
                  type="single"
                  value={selectedGender}
                  onValueChange={(value) => { if (value) setSelectedGender(value as 'boy' | 'girl') }}
                  className="rounded-xl border-amber-200 bg-amber-50/50 overflow-hidden"
                >
                  <ToggleGroupItem
                    value="boy"
                    className="data-[state=on]:bg-gradient-to-r data-[state=on]:from-blue-500 data-[state=on]:to-indigo-500 data-[state=on]:text-white data-[state=on]:shadow-sm px-6 py-2 text-sm font-medium transition-all duration-200 flex-1"
                  >
                    &#x1F466; Boy
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="girl"
                    className="data-[state=on]:bg-gradient-to-r data-[state=on]:from-pink-500 data-[state=on]:to-rose-500 data-[state=on]:text-white data-[state=on]:shadow-sm px-6 py-2 text-sm font-medium transition-all duration-200 flex-1"
                  >
                    &#x1F467; Girl
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* City Info Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-amber-100 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Region</p>
              <p className="text-sm font-semibold text-gray-900">{city.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-amber-100 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
              <HomeIcon className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Villages</p>
              <p className="text-sm font-semibold text-gray-900">{city.villages.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-amber-100 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Post Offices</p>
              <p className="text-sm font-semibold text-gray-900">{uniquePostOffices}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-amber-100 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Hash className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">PIN Code</p>
              <p className="text-sm font-semibold text-gray-900">{city.pin}</p>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="flex justify-center">
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-200/50 hover:shadow-amber-300/60 transition-all duration-300 h-12 px-8 text-base font-semibold rounded-xl cursor-pointer"
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating...' : 'Generate Address'}
          </Button>
        </div>

        {/* Generated Address Display */}
        {currentAddress && currentName && (
          <Card
            key={addressKey}
            className="border-2 border-amber-200 shadow-lg shadow-amber-100/50 overflow-hidden animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
          >
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-base">Generated Address</CardTitle>
                    <CardDescription className="text-xs">
                      {city.name}, {city.district}, {city.state}
                    </CardDescription>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-amber-100 text-amber-700 hover:bg-amber-100 text-xs"
                >
                  PIN: {city.pin}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="relative space-y-4">
              {/* Name Display */}
              <div className={`rounded-xl border p-4 sm:p-5 ${
                selectedGender === 'boy'
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200/60'
                  : 'bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200/60'
              }`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      selectedGender === 'boy'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-pink-100 text-pink-600'
                    }`}>
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className={`text-[10px] font-semibold uppercase tracking-wider ${
                        selectedGender === 'boy' ? 'text-blue-600' : 'text-pink-600'
                      }`}>
                        {selectedGender === 'boy' ? 'Male' : 'Female'} Name
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-gray-900">{currentName}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyName}
                    className={`h-8 w-8 flex-shrink-0 cursor-pointer ${
                      selectedGender === 'boy'
                        ? 'border-blue-200 hover:bg-blue-50 text-blue-600'
                        : 'border-pink-200 hover:bg-pink-50 text-pink-600'
                    }`}
                    title="Copy name"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {/* Full Address */}
              <div className="bg-white rounded-xl border border-amber-100 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-lg sm:text-xl font-medium text-gray-900 leading-relaxed tracking-wide flex-1">
                    {currentAddress.fullAddress}
                  </p>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopy}
                    className="h-9 w-9 flex-shrink-0 border-amber-200 hover:bg-amber-50 hover:border-amber-300 text-amber-700 cursor-pointer"
                    title="Copy name + address"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* City, State, PIN breakdown section */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200/60 p-4 sm:p-5">
                <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <MapPinned className="w-3.5 h-3.5" />
                  Address Details
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">Name</p>
                    <p className="text-sm font-semibold text-gray-900">{currentName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">Village / Area</p>
                    <p className="text-sm font-semibold text-gray-900">{currentAddress.village}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">Post Office</p>
                    <p className="text-sm font-semibold text-gray-900">{currentAddress.postOffice}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">City</p>
                    <p className="text-sm font-semibold text-gray-900">{currentAddress.city}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">State</p>
                    <p className="text-sm font-semibold text-gray-900">{currentAddress.state}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">District</p>
                    <p className="text-sm font-semibold text-gray-900">{city.district}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium">P.S.</p>
                    <p className="text-sm font-semibold text-gray-900">{city.policeStation}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                      <Mail className="w-3 h-3" /> PIN Code
                    </p>
                    <p className="text-sm font-bold text-amber-700">{currentAddress.pin}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="border-amber-200 hover:bg-amber-50 hover:border-amber-300 text-amber-700 gap-2 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  Copy Name + Address
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No address state */}
        {!currentAddress && (
          <Card className="border-dashed border-2 border-amber-200 bg-amber-50/30">
            <CardContent className="pt-6 pb-6">
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700">No address generated yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Click the &quot;Generate Address&quot; button above to get started
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <div className="space-y-4">
            <Separator className="bg-amber-100" />
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <h3 className="font-semibold text-gray-900">Recent History</h3>
              <Badge variant="outline" className="text-xs text-muted-foreground">
                Last {history.length}
              </Badge>
            </div>

            <div className="space-y-2">
              {history.map((item, index) => (
                <Card
                  key={item.id}
                  className="border border-amber-100/80 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-200 animate-in fade-in-0 slide-in-from-bottom-2 duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardContent className="py-3 px-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-amber-600">
                            {history.length - index}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">
                            {item.name}
                          </p>
                          <p className="text-sm font-medium text-gray-600 leading-relaxed mt-0.5">
                            {item.address.fullAddress}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-amber-50 text-amber-600">
                              {item.address.city}
                            </Badge>
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-green-50 text-green-600">
                              {item.address.pin}
                            </Badge>
                            <span className="text-[11px] text-muted-foreground">
                              {formatTime(item.timestamp)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 flex-shrink-0 hover:bg-amber-50 cursor-pointer"
                        onClick={() => handleCopyHistoryItem(item)}
                      >
                        <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-amber-500" />
                  <h4 className="font-semibold text-sm text-gray-900">About Tarakeswar</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Tarakeswar is a town and municipality in the Hooghly district, famous for
                  the Tarakeswar Temple dedicated to Lord Shiva. Addresses cover a 5-6 km radius
                  including nearby villages like Ramnagar, Bhimpur, Shyampur, Talpur, and more.
                  Only PIN 712410 is used for this region.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-[10px]">PIN: 712410</Badge>
                  <Badge variant="outline" className="text-[10px]">P.S. Tarakeswar</Badge>
                  <Badge variant="outline" className="text-[10px]">Hooghly District</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-amber-500" />
                  <h4 className="font-semibold text-sm text-gray-900">About Champadanga</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Champadanga is a census town in Hooghly district, known for its rich cultural
                  heritage and educational institutions. The area spans a 4 km radius covering
                  villages like Binagram, Shyampur, Ramnarayanpur under the Champadanga Sub Post Office.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-[10px]">PIN: 712401</Badge>
                  <Badge variant="outline" className="text-[10px]">P.S. Tarakeswar</Badge>
                  <Badge variant="outline" className="text-[10px]">Hooghly District</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-amber-500" />
                  <h4 className="font-semibold text-sm text-gray-900">About Arambagh</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Arambagh is a town, municipality, and community development block in Hooghly
                  district, situated on the bank of the Dwarakeswar River. It is a major
                  agricultural hub with several rice mills and cold storages, located 27 km from
                  Tarakeswar. The block has 15 gram panchayats with 152 inhabited villages.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-[10px]">PIN: 712601</Badge>
                  <Badge variant="outline" className="text-[10px]">P.S. Arambagh</Badge>
                  <Badge variant="outline" className="text-[10px]">Hooghly District</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-amber-100 shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-amber-500" />
                  <h4 className="font-semibold text-sm text-gray-900">About Haripal</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Haripal is a village and CD Block headquarters in Chandannagore subdivision
                  of Hooghly district. Known for the historic Dwarhatta temples and Vivekananda
                  Mahavidyalaya. The CD block has 15 gram panchayats with 152 inhabited villages
                  spread across a predominantly rural landscape.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-[10px]">PIN: 712403</Badge>
                  <Badge variant="outline" className="text-[10px]">P.S. Haripal</Badge>
                  <Badge variant="outline" className="text-[10px]">Hooghly District</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-100 bg-white/60 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Hooghly District, West Bengal, India</span>
            </div>
            <p>
              Addresses and names are randomly generated using real data for testing purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

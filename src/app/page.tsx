'use client'

import { useState, useCallback } from 'react'
import { MapPin, Copy, RefreshCw, Clock, User, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { cityData, generateAddress, generateBengaliName, type GeneratedAddress } from '@/lib/address-data'

interface HistoryItem {
  id: number
  address: GeneratedAddress
  name: string
  gender: 'boy' | 'girl'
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
  const [copied, setCopied] = useState(false)
  const [copiedAddress, setCopiedAddress] = useState(false)
  const { toast } = useToast()

  const city = cityData[selectedCity]

  const handleGenerate = useCallback(() => {
    setIsGenerating(true)
    setCopied(false)
    setCopiedAddress(false)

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
        gender: selectedGender,
        timestamp: new Date(),
      }
      setHistory((prev) => [newHistoryItem, ...prev].slice(0, 5))
    }, 300)
  }, [selectedCity, selectedGender])

  const handleCopy = useCallback(async () => {
    if (!currentAddress || !currentName) return
    const text = `${currentName}\n${currentAddress.fullAddress}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast({ title: 'Copied!', description: 'Name & address copied to clipboard.' })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast({ title: 'Failed to copy', variant: 'destructive' })
    }
  }, [currentAddress, currentName, toast])

  const handleCopyAddress = useCallback(async () => {
    if (!currentAddress) return
    try {
      await navigator.clipboard.writeText(currentAddress.fullAddress)
      setCopiedAddress(true)
      toast({ title: 'Address copied!', description: 'Only the address line copied.' })
      setTimeout(() => setCopiedAddress(false), 2000)
    } catch {
      toast({ title: 'Failed to copy', variant: 'destructive' })
    }
  }, [currentAddress, toast])

  const handleCopyHistoryItem = useCallback(
    async (item: HistoryItem) => {
      const text = `${item.name}\n${item.address.fullAddress}`
      try {
        await navigator.clipboard.writeText(text)
        toast({ title: 'Copied!' })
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
    })
  }

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-5 py-5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <MapPin className="w-[18px] h-[18px] text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">
              WB Address Generator
            </h1>
            <p className="text-[11px] text-gray-400 font-medium">
              Hooghly District &middot; West Bengal
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-6 space-y-5">
        {/* City Selector - Pill Style */}
        <div className="space-y-2.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Region</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(cityData).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setSelectedCity(key)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedCity === key
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="mr-1.5">{data.emoji}</span>
                {data.name}
              </button>
            ))}
          </div>
        </div>

        {/* Gender Selector */}
        <div className="space-y-2.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Name Gender</label>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedGender('boy')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                selectedGender === 'boy'
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              <User className="w-4 h-4" />
              Boy
            </button>
            <button
              onClick={() => setSelectedGender('girl')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                selectedGender === 'girl'
                  ? 'bg-rose-500 text-white shadow-sm shadow-rose-100'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              <User className="w-4 h-4" />
              Girl
            </button>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white rounded-lg border border-gray-100 px-3 py-2.5">
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Villages</p>
            <p className="text-sm font-bold text-gray-900">{city.villages.length}</p>
          </div>
          <div className="flex-1 bg-white rounded-lg border border-gray-100 px-3 py-2.5">
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">PIN Code</p>
            <p className="text-sm font-bold text-gray-900">{city.pin}</p>
          </div>
          <div className="flex-1 bg-white rounded-lg border border-gray-100 px-3 py-2.5">
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">P.S.</p>
            <p className="text-sm font-bold text-gray-900">{city.policeStation}</p>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white h-11 rounded-lg text-sm font-semibold shadow-sm cursor-pointer transition-all duration-200"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Generating...' : 'Generate Address'}
        </Button>

        {/* Generated Result */}
        {currentAddress && currentName && (
          <Card
            key={addressKey}
            className="border border-gray-200 shadow-sm bg-white overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Name Header */}
              <div className={`px-5 py-4 flex items-center justify-between ${
                selectedGender === 'boy'
                  ? 'bg-blue-50/70 border-b border-blue-100/60'
                  : 'bg-rose-50/70 border-b border-rose-100/60'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    selectedGender === 'boy'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-rose-100 text-rose-600'
                  }`}>
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${
                      selectedGender === 'boy' ? 'text-blue-500' : 'text-rose-500'
                    }`}>
                      {selectedGender === 'boy' ? 'Male' : 'Female'}
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-0.5">{currentName}</p>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-base font-medium text-gray-800 leading-relaxed flex-1">
                    {currentAddress.fullAddress}
                  </p>
                  <Button
                    onClick={handleCopyAddress}
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 flex-shrink-0 hover:bg-gray-100 cursor-pointer rounded-lg"
                  >
                    {copiedAddress ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Address Details Grid */}
              <div className="px-5 pb-4">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 bg-gray-50 rounded-lg p-3.5">
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Village / Area</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{currentAddress.village}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Post Office</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{currentAddress.postOffice}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">City</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{currentAddress.city}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">State</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{currentAddress.state}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">District</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{city.district}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">PIN Code</p>
                    <p className="text-sm font-bold text-gray-900 mt-0.5">{currentAddress.pin}</p>
                  </div>
                </div>
              </div>

              {/* Copy Button */}
              <div className="px-5 pb-4">
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  className="w-full h-10 rounded-lg text-sm font-semibold border-gray-200 hover:bg-gray-50 cursor-pointer gap-2 transition-all duration-200"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-green-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Name & Address
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!currentAddress && (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 py-12 flex flex-col items-center justify-center text-center px-6">
            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-gray-300" />
            </div>
            <p className="text-sm font-semibold text-gray-500">No address yet</p>
            <p className="text-xs text-gray-400 mt-1">Click the button above to generate</p>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 pt-2">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent</h3>
            </div>
            <div className="space-y-2">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg border border-gray-100 px-4 py-3 hover:border-gray-200 transition-colors duration-150"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed truncate">
                        {item.address.fullAddress}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Badge
                          variant="secondary"
                          className={`text-[10px] px-1.5 py-0 font-medium ${
                            item.gender === 'boy'
                              ? 'bg-blue-50 text-blue-600 hover:bg-blue-50'
                              : 'bg-rose-50 text-rose-500 hover:bg-rose-50'
                          }`}
                        >
                          {item.address.city}
                        </Badge>
                        <span className="text-[10px] text-gray-400">{formatTime(item.timestamp)}</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 flex-shrink-0 hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleCopyHistoryItem(item)}
                    >
                      <Copy className="w-3.5 h-3.5 text-gray-400" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-8">
        <div className="max-w-2xl mx-auto px-5 py-5">
          <p className="text-[11px] text-gray-400 text-center">
            Randomly generated addresses & names for testing purposes only.
          </p>
        </div>
      </footer>
    </div>
  )
}
